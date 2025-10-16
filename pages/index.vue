<script setup>
const {data} = await useFetch('/api/example', {
    method:'post',
    body: {name: 'alex', id:1}
})

</script>
<template>


<!-- <header class="bg-dark p-3">
    <ul>
        <li class="nav-item"><NuxtLink class="nav-link text-white" to="/">Главная</NuxtLink></li>
        <li class="nav-item"><NuxtLink class="nav-link text-white" to="/contacts">Контакты</NuxtLink></li>
        <li class="nav-item"><NuxtLink class="nav-link text-white" to="/users/">Пользователи</NuxtLink></li>
    </ul>
</header> -->

    <h1>Home page</h1>
        <Alert color="primary">A simple primary wow</Alert>

        {{ data.mess }}



</template>


<style>

header a:not(.router-link-exact-active):hover {
    text-decoration: underline;
}

header a.router-link-exact-active {
    color: #ffb636!important;
    font-weight: 500;
}

h1 {
    color: red;
}
</style>