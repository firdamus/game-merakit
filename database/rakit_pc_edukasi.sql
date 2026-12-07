/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.16-MariaDB, for Win64 (AMD64)
--
-- Host: 127.0.0.1    Database: rakit_pc_edukasi
-- ------------------------------------------------------
-- Server version	10.11.16-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `rakit_pc_edukasi`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `rakit_pc_edukasi` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */;

USE `rakit_pc_edukasi`;

--
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` bigint(20) NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache`
--

LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` bigint(20) NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache_locks`
--

LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `failed_jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) NOT NULL,
  `connection` varchar(255) NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_batches`
--

LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` smallint(5) unsigned NOT NULL,
  `reserved_at` int(10) unsigned DEFAULT NULL,
  `available_at` int(10) unsigned NOT NULL,
  `created_at` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leaderboard_entries`
--

DROP TABLE IF EXISTS `leaderboard_entries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `leaderboard_entries` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `player_key` varchar(64) DEFAULT NULL,
  `nama` varchar(40) NOT NULL,
  `avatar` varchar(32) NOT NULL DEFAULT 'cowok1',
  `jenjang` varchar(10) NOT NULL,
  `level` varchar(16) NOT NULL,
  `kelas` tinyint(3) unsigned NOT NULL DEFAULT 7,
  `skor` int(10) unsigned NOT NULL DEFAULT 0,
  `is_real_player` tinyint(1) NOT NULL DEFAULT 0,
  `recorded_at` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `leaderboard_entries_jenjang_level_skor_index` (`jenjang`,`level`,`skor`),
  KEY `leaderboard_entries_player_key_index` (`player_key`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leaderboard_entries`
--

LOCK TABLES `leaderboard_entries` WRITE;
/*!40000 ALTER TABLE `leaderboard_entries` DISABLE KEYS */;
INSERT INTO `leaderboard_entries` VALUES
(1,NULL,'Fajar Pratama','cowok1','smp','easy',8,35000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(2,NULL,'Nadia Rahma','cewek1','smp','easy',7,34000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(3,NULL,'Budi Santoso','cowok3','smp','easy',9,33000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(4,NULL,'Siti Nurhaliza','cewek2','smp','easy',7,31000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(5,NULL,'Rian Hidayat','cowok2','smp','easy',8,29000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(6,NULL,'Dewi Lestari','cewek3','smp','easy',8,28000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(7,NULL,'Dimas Anggara','cowok2','smp','easy',9,26000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(8,NULL,'Aulia Putri','cewek1','smp','easy',7,25000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(9,NULL,'Eko Prasetyo','cowok3','smp','easy',9,22000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(10,NULL,'Zahra Amelia','cewek2','smp','easy',8,20000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(11,NULL,'Fajar Pratama','cowok1','smp','normal',8,33000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(12,NULL,'Budi Santoso','cowok3','smp','normal',9,31000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(13,NULL,'Nadia Rahma','cewek1','smp','normal',7,29000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(14,NULL,'Rian Hidayat','cowok2','smp','normal',8,27000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(15,NULL,'Dimas Anggara','cowok2','smp','normal',9,25000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(16,NULL,'Siti Nurhaliza','cewek2','smp','normal',7,23000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(17,NULL,'Dewi Lestari','cewek3','smp','normal',8,21000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(18,NULL,'Eko Prasetyo','cowok3','smp','normal',9,19000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(19,NULL,'Aulia Putri','cewek1','smp','normal',7,17000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(20,NULL,'Zahra Amelia','cewek2','smp','normal',8,15000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(21,NULL,'Budi Santoso','cowok3','smp','hard',9,32000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(22,NULL,'Fajar Pratama','cowok1','smp','hard',8,29000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(23,NULL,'Dimas Anggara','cowok2','smp','hard',9,27000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(24,NULL,'Rian Hidayat','cowok2','smp','hard',8,24000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(25,NULL,'Nadia Rahma','cewek1','smp','hard',7,22000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(26,NULL,'Siti Nurhaliza','cewek2','smp','hard',7,20000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(27,NULL,'Dewi Lestari','cewek3','smp','hard',8,18000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(28,NULL,'Eko Prasetyo','cowok3','smp','hard',9,16000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(29,NULL,'Aulia Putri','cewek1','smp','hard',7,14000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(30,NULL,'Zahra Amelia','cewek2','smp','hard',8,12000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(31,NULL,'Kevin Wijaya (TKJ)','cowok1','sma','easy',12,35000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(32,NULL,'Alifia Zahran','cewek1','sma','easy',11,35000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(33,NULL,'Bagas Wicaksono','cowok2','sma','easy',11,34000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(34,NULL,'Putri Anggraini','cewek2','sma','easy',10,33000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(35,NULL,'Rizky Ramadhan','cowok3','sma','easy',12,31000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(36,NULL,'Farhan Hakim','cowok1','sma','easy',10,30000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(37,NULL,'Clarissa Maharani','cewek3','sma','easy',11,28000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(38,NULL,'Dani Firmansyah','cowok2','sma','easy',12,27000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(39,NULL,'Tiara Kusuma','cewek1','sma','easy',10,25000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(40,NULL,'Iqbal Maulana','cowok3','sma','easy',11,24000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(41,NULL,'Kevin Wijaya (TKJ)','cowok1','sma','normal',12,34000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(42,NULL,'Bagas Wicaksono','cowok2','sma','normal',11,32000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(43,NULL,'Alifia Zahran','cewek1','sma','normal',11,31000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(44,NULL,'Rizky Ramadhan','cowok3','sma','normal',12,29000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(45,NULL,'Dani Firmansyah','cowok2','sma','normal',12,28000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(46,NULL,'Putri Anggraini','cewek2','sma','normal',10,26000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(47,NULL,'Farhan Hakim','cowok1','sma','normal',10,24000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(48,NULL,'Clarissa Maharani','cewek3','sma','normal',11,22000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(49,NULL,'Iqbal Maulana','cowok3','sma','normal',11,20000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(50,NULL,'Tiara Kusuma','cewek1','sma','normal',10,18000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(51,NULL,'Kevin Wijaya (TKJ)','cowok1','sma','hard',12,33000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(52,NULL,'Dani Firmansyah','cowok2','sma','hard',12,31000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(53,NULL,'Bagas Wicaksono','cowok2','sma','hard',11,29000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(54,NULL,'Alifia Zahran','cewek1','sma','hard',11,28000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(55,NULL,'Rizky Ramadhan','cowok3','sma','hard',12,26000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(56,NULL,'Farhan Hakim','cowok1','sma','hard',10,23000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(57,NULL,'Putri Anggraini','cewek2','sma','hard',10,21000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(58,NULL,'Clarissa Maharani','cewek3','sma','hard',11,19000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(59,NULL,'Iqbal Maulana','cowok3','sma','hard',11,17000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(60,NULL,'Tiara Kusuma','cewek1','sma','hard',10,15000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(61,NULL,'Kevin Wijaya (TKJ)','cowok1','smk','easy',12,35000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(62,NULL,'Alifia Zahran','cewek1','smk','easy',11,35000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(63,NULL,'Bagas Wicaksono','cowok2','smk','easy',11,34000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(64,NULL,'Putri Anggraini','cewek2','smk','easy',10,33000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(65,NULL,'Rizky Ramadhan','cowok3','smk','easy',12,31000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(66,NULL,'Farhan Hakim','cowok1','smk','easy',10,30000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(67,NULL,'Clarissa Maharani','cewek3','smk','easy',11,28000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(68,NULL,'Dani Firmansyah','cowok2','smk','easy',12,27000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(69,NULL,'Tiara Kusuma','cewek1','smk','easy',10,25000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(70,NULL,'Iqbal Maulana','cowok3','smk','easy',11,24000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(71,NULL,'Kevin Wijaya (TKJ)','cowok1','smk','normal',12,34000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(72,NULL,'Bagas Wicaksono','cowok2','smk','normal',11,32000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(73,NULL,'Alifia Zahran','cewek1','smk','normal',11,31000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(74,NULL,'Rizky Ramadhan','cowok3','smk','normal',12,29000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(75,NULL,'Dani Firmansyah','cowok2','smk','normal',12,28000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(76,NULL,'Putri Anggraini','cewek2','smk','normal',10,26000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(77,NULL,'Farhan Hakim','cowok1','smk','normal',10,24000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(78,NULL,'Clarissa Maharani','cewek3','smk','normal',11,22000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(79,NULL,'Iqbal Maulana','cowok3','smk','normal',11,20000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(80,NULL,'Tiara Kusuma','cewek1','smk','normal',10,18000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(81,NULL,'Kevin Wijaya (TKJ)','cowok1','smk','hard',12,33000,0,'2026-10-12','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(82,NULL,'Dani Firmansyah','cowok2','smk','hard',12,31000,0,'2026-10-11','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(83,NULL,'Bagas Wicaksono','cowok2','smk','hard',11,29000,0,'2026-10-10','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(84,NULL,'Alifia Zahran','cewek1','smk','hard',11,28000,0,'2026-10-09','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(85,NULL,'Rizky Ramadhan','cowok3','smk','hard',12,26000,0,'2026-10-08','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(86,NULL,'Farhan Hakim','cowok1','smk','hard',10,23000,0,'2026-10-07','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(87,NULL,'Putri Anggraini','cewek2','smk','hard',10,21000,0,'2026-10-06','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(88,NULL,'Clarissa Maharani','cewek3','smk','hard',11,19000,0,'2026-10-05','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(89,NULL,'Iqbal Maulana','cowok3','smk','hard',11,17000,0,'2026-10-04','2026-12-07 05:25:31','2026-12-07 05:25:31'),
(90,NULL,'Tiara Kusuma','cewek1','smk','hard',10,15000,0,'2026-10-03','2026-12-07 05:25:31','2026-12-07 05:25:31');
/*!40000 ALTER TABLE `leaderboard_entries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES
(1,'0001_01_01_000000_create_users_table',1),
(2,'0001_01_01_000001_create_cache_table',1),
(3,'0001_01_01_000002_create_jobs_table',1),
(4,'2026_12_05_000001_create_players_table',1),
(5,'2026_12_05_000002_create_quiz_scores_table',1),
(6,'2026_12_05_000003_create_leaderboard_entries_table',1),
(7,'2026_12_06_000004_add_auth_columns_to_players_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `password_reset_tokens`
--

LOCK TABLES `password_reset_tokens` WRITE;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `players`
--

DROP TABLE IF EXISTS `players`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `players` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `player_key` varchar(64) NOT NULL,
  `username` varchar(40) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `nama` varchar(20) NOT NULL DEFAULT 'Guest',
  `avatar` varchar(32) NOT NULL DEFAULT 'cowok1',
  `jenjang` varchar(10) NOT NULL DEFAULT 'smp',
  `kelas` tinyint(3) unsigned NOT NULL DEFAULT 7,
  `no_teknisi` varchar(20) DEFAULT NULL,
  `vol_backsound` decimal(3,2) NOT NULL DEFAULT 0.60,
  `vol_klik` decimal(3,2) NOT NULL DEFAULT 0.80,
  `game_state` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`game_state`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `players_player_key_unique` (`player_key`),
  UNIQUE KEY `players_username_unique` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `players`
--

LOCK TABLES `players` WRITE;
/*!40000 ALTER TABLE `players` DISABLE KEYS */;
/*!40000 ALTER TABLE `players` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `quiz_scores`
--

DROP TABLE IF EXISTS `quiz_scores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `quiz_scores` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `player_id` bigint(20) unsigned NOT NULL,
  `jenjang` varchar(10) NOT NULL,
  `level` varchar(16) NOT NULL,
  `tertinggi` int(10) unsigned NOT NULL DEFAULT 0,
  `maks` int(10) unsigned NOT NULL DEFAULT 35000,
  `benar` int(10) unsigned NOT NULL DEFAULT 0,
  `salah` int(10) unsigned NOT NULL DEFAULT 0,
  `percobaan` int(10) unsigned NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `quiz_scores_player_id_jenjang_level_unique` (`player_id`,`jenjang`,`level`),
  CONSTRAINT `quiz_scores_player_id_foreign` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `quiz_scores`
--

LOCK TABLES `quiz_scores` WRITE;
/*!40000 ALTER TABLE `quiz_scores` DISABLE KEYS */;
/*!40000 ALTER TABLE `quiz_scores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-07 19:26:05
