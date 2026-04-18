<template>
    <div></div>
</template>

<script>
export default {
    async created() {
        try {
            await this.$store.dispatch('auth/logout') 
            this.$router.push('/login') 
        } catch (error) {
            console.error("Logout failed:", error)
        }
    }
}
</script>