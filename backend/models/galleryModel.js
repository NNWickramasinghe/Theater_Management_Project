import db from "../config/db.js";

// INSERT IMAGE
export const UpdateGallery = (gallery, callback) => {
  const sql = "INSERT INTO gallery_update(eventImage) VALUES (?)";

  db.query(sql, [gallery.eventImage], callback);
};

// VIEW IMAGE
export const ViewGallery = (callback) => {
  const sql = "SELECT * FROM gallery_update";

  db.query(sql, callback);
};

// DELETE IMAGE
export const deleteGallery = (id, callback) => {
  const sql = "DELETE FROM gallery_update WHERE imageId = ?";

  db.query(sql, [id], callback);
};
