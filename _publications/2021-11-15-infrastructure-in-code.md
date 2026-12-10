---
title: "Infrastructure in Code: Towards Developer-Friendly Cloud Applications"
description: "Infrastructure in Code, the concept of deducing cloud infrastructure from the application code itself, and our framework that implements it."
authors: '<i>Vladislav Tankov, Dmitriy Valchuk, Yaroslav Golubev, and Timofey Bryksin</i>'
collection: publications
status: "published"
permalink: /publications/2021-11-15-infrastructure-in-code
date: 2021-11-15
venue: "the proceedings of <b>ASE'21</b>"
pdf: 'https://arxiv.org/abs/2108.07842'
tool: 'https://github.com/JetBrains/kotless'
paperurl: 'https://doi.org/10.1109/ASE51524.2021.9678943'
video: 'https://www.youtube.com/watch?v=8tAm2L4dE7o'
slides: 'https://docs.google.com/presentation/d/1_Q7TVFk2Yl4Mh4DDRE5Ieh_luD8qHMu4n0XG0zuoHCc'
counter_id: 'C11'
level: 'A*'
abstract: '<p><b>Abstract</b>. The popularity of cloud technologies has led to the development of a new type of applications that specifically target cloud environments. Such applications require a lot of cloud infrastructure to run, which brought about the Infrastructure as Code approach, where the infrastructure is also coded using a separate language in parallel to the main application. In this paper, we propose a new concept of Infrastructure in Code, where the infrastructure is deduced from the application code itself, without the need for separate specifications. We describe this concept, discuss existing solutions that can be classified as Infrastructure in Code and their limitations, and then present our own framework called Kotless - an extendable cloud-agnostic serverless framework for Kotlin that supports two cloud providers, three DSLs, and two runtimes. Finally, we showcase the usefulness of Kotless by demonstrating its efficiency in migrating an existing application to a serverless environment.</p>'
---