import { Request, Response } from 'express';
import Tourist from '../models/Tourist';
import { encrypt, decrypt, generatedPublicKey } from '../auth/encrypt-decrypt';

export async function getTourists(req: Request, res: Response) {
  try {
    const tourists = await Tourist.find().lean();
    res.status(200).json(tourists);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tourists', error });
  }
}

export async function createTourist(req: Request, res: Response) {
  try {
    const {
      name,
      phn_no,
      email,
      dob,
      gender,
      aadhar_no,
      password,
    }: {
      name: string;
      phn_no: string;
      email: string;
      dob: string;
      gender: string;
      aadhar_no: string;
      password: string;
    } = req.body;

    const public_key = await generatedPublicKey(req.body);
    const hashedPassword = await encrypt(password);
    const code = Math.floor(100000 + Math.random() * 900000);
    const dobDate = new Date(dob);
    const onlyDate = new Date(dobDate.toISOString().split('T')[0]);

    const newTourist = new Tourist({
      public_key,
      code,
      name,
      phn_no,
      email,
      dob: onlyDate,
      gender,
      aadhar_no,
      password: hashedPassword,
    });

    await newTourist.save();

    res.status(201).json({
      message: 'Tourist created successfully',
      status: 201,
      public_key,
    });
  } catch (error) {
    res.status(500).json({ message: 'Tourist Not Created', error });
  }
}

export async function loginTourist(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const tourist = await Tourist.findOne({ email }).lean();

    if (!tourist) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await decrypt(password, tourist.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.status(200).json({ message: 'Login successful', public_key: tourist.public_key });
  } catch (error) {
    res.status(500).json({ message: 'Error during login', error });
  }
}

export async function getTouristCode(req: Request, res: Response) {
  const rawPublicKey = req.params.public_key;
  const public_key = Array.isArray(rawPublicKey) ? rawPublicKey[0] : rawPublicKey;

  if (!public_key) {
    return res.status(400).json({ message: 'public_key is required' });
  }

  try {
    const tourist = await Tourist.findOne({ public_key }).select('code').lean();

    if (!tourist) {
      return res.status(404).json({ message: 'Tourist not found' });
    }

    res.status(200).json({ code: tourist.code });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tourist code', error });
  }
}
