<template>
  <section v-if="showHeader">
    <div>
      <component :is="selectedHeader"></component>
    </div>
  </section>
  <div id="buton">
    <router-view></router-view>
  </div>
</template>

<script>
import TheHeader from "./components/layout/TheHeader.vue";
import UserHeader from "./components/layout/UserHeader.vue";

export default {
  components: { TheHeader, UserHeader },
  name: "App",
  computed: {

    showHeader() {
      return (
        this.$route?.path &&
        !["LoginPage", "RegisterPage", "LogoutPage", "NotFoundPage"].includes(
          this.$route.name
        )
      );
    },
    selectedHeader() {
      if (!this.$route?.path) return null; 
      return this.$route.path.includes("admin") ? TheHeader : UserHeader;
    },
  },
};
</script>

<style scoped>


nav {
  background: #333;
  padding: 10px;
}

nav a {
  color: white;
  text-decoration: none;
  margin: 0 15px;
}

nav a:hover {
  text-decoration: underline;
}

section {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: white;
  z-index: 1000;
  padding: 10px 0;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
}

#buton {
  /* margin-top: 60px; */
  text-align: center;
  font-family: Arial, sans-serif;

}

</style>
