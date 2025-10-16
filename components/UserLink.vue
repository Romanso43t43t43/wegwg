<script setup>

const {user} = defineProps(['user'])
</script>


<template>

<NuxtLink class="btn btn-primary"
:to="`/users/user-${ user.id }`">{{ user.firstName }} {{ user.lastName }}</NuxtLink>

</template>
