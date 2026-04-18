<template>
    <header>
      <nav class="navbar">
        <div class="nav-left">
          <router-link :to="`/user/dashboard`">Home</router-link> |
          <router-link :to="{ name: 'ScoresPage' }">Scores</router-link> |
          <router-link :to="`/summary-user`">Summary</router-link> |
          <router-link to="/logout">Logout</router-link>
        </div>
        <div class="nav-right">
          <input type="text" class="search-box" placeholder="searchQuery" />
          <span class="welcome-text">Welcome {{ userFullname }}</span>
        </div>
      </nav>
    </header>
  </template>

<script>
import { mapGetters, mapMutations } from "vuex";
export default {
  name: "UserHeader",
  props: ["fullname"],
  computed: {
    ...mapGetters("auth", ["getFullName"]),
    ...mapGetters("search", ["getSearchQuery"]),
    searchQuery: {
      get() {
        return this.getSearchQuery;
      },
      set(value) {
        this.SET_SEARCH_QUERY(value);
      }
    },
    userFullname() {
      return this.getFullName;
    },
    getUserId() {
      return this.$store.getters["auth/getUserId"];
    }
  },
  methods: {
    ...mapMutations("search", ["SET_SEARCH_QUERY"])
  }
}
</script>
  <style scoped>
  
  body {
    padding-top: 5rem; 
  }
  
 
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background: #3d008d; 
    padding: 15px 20px;
    font-size: 18px;
    border-bottom: 3px solid #f391e3;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 1000;
  }
  
 
  .nav-left a {
    margin-right: 15px;
    text-decoration: none;
    color: #f391e3;
    font-weight: bold;
    transition: color 0.3s ease;
  }
  
 
  .nav-left a:hover,
  .nav-left a.router-link-active {
    color: #fff;
    border-bottom: 2px solid #fff;
  }
  
  
  .nav-right {
    display: flex;
    align-items: center;
  }
  
  
  .search-box {
    padding: 8px;
    margin-right: 15px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
    width: 180px;
  }
  
  
  .welcome-text {
    font-weight: bold;
    color: #ff9800;
    font-size: 16px;
  }
  </style>
  