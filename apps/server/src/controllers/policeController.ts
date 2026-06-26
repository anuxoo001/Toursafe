import { Request, Response } from 'express';
import Police from '../models/Police';
import { encrypt, decrypt } from '../auth/encrypt-decrypt';

export async function loginPolice(req: Request, res: Response) {
  try {
    const { policeId, password }: { policeId: string; password: string } = req.body;

    if (!policeId || !password) {
      return res.status(400).json({ message: 'Police ID and password are required' });
    }

    const police = await Police.findOne({
      $or: [{ phn_no: policeId }, { name: policeId }],
    }).lean();

    if (!police || !police.password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await decrypt(password, police.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.status(200).json({ message: 'Login successful', police: { id: police._id, name: police.name, region: police.region } });
  } catch (error) {
    res.status(500).json({ message: 'Error during police login', error });
  }
}

export async function registerPolice(req: Request, res: Response) {
  try {
    const { name, region, phn_no, password }: { name: string; region: string; phn_no: string; password: string } = req.body;

    if (!name || !region || !phn_no || !password) {
      return res.status(400).json({ message: 'Name, region, phone number, and password are required' });
    }

    const hashedPassword = await encrypt(password);

    const newPolice = new Police({
      name,
      region,
      phn_no,
      password: hashedPassword,
    });

    await newPolice.save();

    res.status(201).json({ message: 'Police created successfully', police: { id: newPolice._id, name: newPolice.name, region: newPolice.region } });
  } catch (error) {
    res.status(500).json({ message: 'Error creating police', error });
  }
}
