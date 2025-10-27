const User = require("../models/customerSchema");
var moment = require("moment");

//  ============================================================
//     function to find all data of User and render index page
//  ===========================================================

const user_index_get = (req, res) => {
  // result ==> array of objects
  User.find()
    .then((result) => {
      res.render("index", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

//  ============================================================
//     function to find data by id of User and render edit page
//  ===========================================================
const user_edit_get = (req, res) => {
  User.findById(req.params.id)
    .then((result) => {
      res.render("user/edit", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};
//  ============================================================
//     function to find all data of User and render view page
//  ===========================================================
const user_view_get = (req, res) => {
  // result ==> object
  User.findById(req.params.id)
    .then((result) => {
      res.render("user/view", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};
//  ============================================================
//     function to search  data and render search page
//  ===========================================================
const user_search_post = (req, res) => {
  const searchText = req.body.searchText.trim();

  User.find({ $or: [{ fireName: searchText }, { lastName: searchText }] })
    .then((result) => {
      console.log(result);
      res.render("user/search", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};
//  ============================================================
//     function to delete data and render index page
//  ===========================================================
const user_delete = (req, res) => {
  User.deleteOne({ _id: req.params.id })
    .then((result) => {
      res.redirect("/");
      console.log(result);
    })
    .catch((err) => {
      console.log(err);
    });
};
//  ============================================================
//     function to update data of User and render index page
//  ===========================================================
const user_put = (req, res) => {
  User.updateOne({ _id: req.params.id }, req.body)
    .then((result) => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
};
//  ============================================================
//     function to  render add page
//  ===========================================================
const user_add_get = (req, res) => {
  res.render("user/add");
};
//  ============================================================
//     function to create data  and render index page
//  ===========================================================
const user_post = (req, res) => {
  User.create(req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
};

module.exports = {
  user_index_get,
  user_edit_get,
  user_view_get,
  user_search_post,
  user_delete,
  user_put,
  user_add_get,
  user_post,
};
