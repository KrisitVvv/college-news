-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- 主机： localhost:3306
-- 生成日期： 2025-10-24 18:32:35
-- 服务器版本： 5.6.51
-- PHP 版本： 7.4.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- 数据库： `s8737198`
--

-- --------------------------------------------------------

--
-- 表的结构 `document_form`
--

CREATE TABLE `document_form` (
  `name` varchar(50) NOT NULL,
  `term` varchar(25) NOT NULL,
  `major` varchar(30) NOT NULL,
  `download` varchar(40) NOT NULL,
  `type` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `document_notice`
--

CREATE TABLE `document_notice` (
  `name` varchar(50) NOT NULL,
  `term` varchar(25) NOT NULL,
  `major` varchar(30) NOT NULL,
  `download` varchar(40) NOT NULL,
  `type` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `document_study`
--

CREATE TABLE `document_study` (
  `name` varchar(50) NOT NULL,
  `subject` varchar(20) NOT NULL,
  `term` varchar(25) NOT NULL,
  `major` varchar(30) NOT NULL,
  `download` varchar(40) NOT NULL,
  `type` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `encyclopedia_college`
--

CREATE TABLE `encyclopedia_college` (
  `id` int(11) NOT NULL,
  `name` varchar(20) NOT NULL,
  `src` varchar(50) NOT NULL,
  `intro` varchar(255) NOT NULL,
  `moreinfo` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `encyclopedia_department`
--

CREATE TABLE `encyclopedia_department` (
  `id` int(11) NOT NULL,
  `name` varchar(30) NOT NULL,
  `src` varchar(50) NOT NULL,
  `intro` varchar(255) NOT NULL,
  `moreinfo` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `encyclopedia_stu_union`
--

CREATE TABLE `encyclopedia_stu_union` (
  `id` int(11) NOT NULL,
  `name` varchar(20) NOT NULL,
  `src` varchar(50) NOT NULL,
  `intro` varchar(255) NOT NULL,
  `moreinfo` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `event`
--

CREATE TABLE `event` (
  `eventid` int(11) NOT NULL,
  `title` char(50) DEFAULT NULL,
  `starttime` char(20) DEFAULT NULL,
  `endtime` char(20) CHARACTER SET utf8 COLLATE utf8_danish_ci DEFAULT NULL,
  `type` char(10) DEFAULT NULL,
  `range` char(30) DEFAULT NULL,
  `space` char(100) DEFAULT NULL,
  `CreateTime` datetime DEFAULT CURRENT_TIMESTAMP,
  `status` tinyint(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `show_event`
--

CREATE TABLE `show_event` (
  `eventid` int(11) NOT NULL,
  `title` char(50) DEFAULT NULL,
  `starttime` char(20) DEFAULT NULL,
  `endtime` char(20) DEFAULT NULL,
  `type` char(10) DEFAULT NULL,
  `range` char(30) DEFAULT NULL,
  `space` char(100) DEFAULT NULL,
  `CreateTime` datetime DEFAULT CURRENT_TIMESTAMP,
  `status` tinyint(1) DEFAULT NULL,
  `hot` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- 表的结构 `user`
--

CREATE TABLE `user` (
  `id` char(35) NOT NULL,
  `name` char(20) NOT NULL,
  `college` varchar(255) DEFAULT NULL,
  `grade` char(30) DEFAULT NULL,
  `authority` varchar(6) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- 转储表的索引
--

--
-- 表的索引 `encyclopedia_college`
--
ALTER TABLE `encyclopedia_college`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id` (`id`);

--
-- 表的索引 `encyclopedia_department`
--
ALTER TABLE `encyclopedia_department`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id` (`id`);

--
-- 表的索引 `encyclopedia_stu_union`
--
ALTER TABLE `encyclopedia_stu_union`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id` (`id`);

--
-- 表的索引 `event`
--
ALTER TABLE `event`
  ADD PRIMARY KEY (`eventid`) USING BTREE;

--
-- 表的索引 `show_event`
--
ALTER TABLE `show_event`
  ADD PRIMARY KEY (`eventid`) USING BTREE;

--
-- 表的索引 `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id` (`id`);

--
-- 在导出的表使用AUTO_INCREMENT
--

--
-- 使用表AUTO_INCREMENT `encyclopedia_college`
--
ALTER TABLE `encyclopedia_college`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- 使用表AUTO_INCREMENT `encyclopedia_department`
--
ALTER TABLE `encyclopedia_department`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- 使用表AUTO_INCREMENT `encyclopedia_stu_union`
--
ALTER TABLE `encyclopedia_stu_union`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- 使用表AUTO_INCREMENT `event`
--
ALTER TABLE `event`
  MODIFY `eventid` int(11) NOT NULL AUTO_INCREMENT;

--
-- 使用表AUTO_INCREMENT `show_event`
--
ALTER TABLE `show_event`
  MODIFY `eventid` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
