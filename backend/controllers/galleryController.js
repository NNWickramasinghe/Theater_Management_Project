import {
  UpdateGallery,
  ViewGallery,
  deleteGallery,
} from "../models/galleryModel.js";

// CREATE / UPLOAD GALLERY IMAGE
export const gallery = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imageName = req.file.filename; // only save filename

    UpdateGallery({ eventImage: imageName }, (err) => {
      if (err) {
        console.log(err);
        return res
          .status(500)
          .json({ message: "Database Error", error: err.message });
      }

      res.json({
        message: "Gallery Saved Successfully",
        data: { eventImage: imageName },
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// VIEW GALLERY
export const getGallery = (req, res) => {
  ViewGallery((err, data) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Error fetching gallery", error: err.message });
    res.json(data);
  });
};

// DELETE GALLERY IMAGE
export const deleteGalleryController = (req, res) => {
  const id = req.params.id;
  deleteGallery(id, (err) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Error deleting gallery", error: err.message });
    res.json({ message: "Deleted Successfully" });
  });
};
