import { useState } from 'react';
import './VendorProfile.css';

const PORTFOLIO_IMG = 'https://api.builder.io/api/v1/image/assets/TEMP/1296f39b39c3ad4aea565e97d41f6f798a05ad87?width=168';
const WEDDING_IMG = 'https://api.builder.io/api/v1/image/assets/TEMP/1296f39b39c3ad4aea565e97d41f6f798a05ad87?width=500';
const HERO_IMG = 'https://api.builder.io/api/v1/image/assets/TEMP/93ff2ecf7e17dbc482c73d14cbf6c02d6768dfd0?width=786';
const MIC_IMG = 'https://api.builder.io/api/v1/image/assets/TEMP/c1f321bf6b3b353c23a212bb4136df0c042b1349?width=64';
const CAMERA_IMG = 'https://api.builder.io/api/v1/image/assets/TEMP/e64e7f27240f48bec1e21c5218150b8b07d0e3fa?width=84';
const AVATAR_IMG = 'https://api.builder.io/api/v1/image/assets/TEMP/9a7e7822bb96c2c71534304b8090252c8c25e1f1?width=60';

const TABS = ['Services', 'Portfolio', 'Reviews', 'FAQs'];

const SERVICES = [
  { id: 1, name: 'Bronze', category: 'MC & Music', price: 'Tzs 800,000', img: MIC_IMG },
  { id: 2, name: 'Bronze', category: 'MC & Music', price: 'Tzs 800,000', img: MIC_IMG },
  { id: 3, name: 'Bronze', category: 'MC & Music', price: 'Tzs 800,000', img: MIC_IMG, viewDetail: true },
  { id: 4, name: 'Mc & Musics', category: null, price: 'Tzs 400,000', compact: true },
  { id: 5, name: 'Mc & Musics', category: null, price: 'Tzs 400,000', compact: true },
];

const REVIEWS = [
  {
    id: 1,
    name: 'John Doe',
    rating: 4.9,
    title: 'So satisfied !',
    body: 'I like the photographer very much , the Picture are in good quality and beautiful style , He gave the Photos back quickly, I recommend',
    avatar: AVATAR_IMG,
  },
  {
    id: 2,
    name: 'John Doe',
    rating: 4.9,
    title: 'Nice Experience',
    body: 'I like the photographer very much , the Picture are in good quality and beautiful style , He gave the Photos back quickly, I recommend',
    avatar: AVATAR_IMG,
  },
];

const portfolioImages = Array(12).fill(PORTFOLIO_IMG);

function StarIcon({ filled = true, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M10 0L12.2451 6.90983H19.5106L13.6327 11.1803L15.8779 18.0902L10 13.8197L4.12215 18.0902L6.36729 11.1803L0.489435 6.90983H7.75486L10 0Z" fill={filled ? '#C97A5A' : 'none'} stroke="#C97A5A" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path d="M7.5175 10.0077C7.66034 8.878 9.12847 7.34268 10.2936 7.51304L10.2917 7.51118C11.4256 7.72665 12.3232 9.67826 12.8294 10.5558C13.188 11.1925 12.9551 11.8376 12.6206 12.1098C12.1694 12.4735 11.4637 12.9754 11.6118 13.4792C11.875 14.375 15 17.5 16.537 18.3884C17.1188 18.7246 17.5406 17.8378 17.9009 17.3834C18.1626 17.0339 18.8083 16.825 19.4435 17.17C20.3923 17.7225 21.286 18.3646 22.1125 19.0875C22.5253 19.4325 22.6221 19.9424 22.3361 20.4813C21.8324 21.4304 20.3754 22.682 19.3178 22.4276C17.4705 21.9835 10 19.0875 7.60041 10.6975C7.46546 10.3006 7.49944 10.1506 7.5175 10.0077Z" fill="#0F0F0F"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M15 28.75C13.4705 28.75 12.6243 28.5859 11.25 28.125L8.61804 29.441C6.95578 30.2721 5 29.0634 5 27.2049V24.375C2.30819 21.865 1.25 18.9709 1.25 15C1.25 7.40609 7.40609 1.25 15 1.25C22.5939 1.25 28.75 7.40609 28.75 15C28.75 22.5939 22.5939 28.75 15 28.75ZM7.5 23.2879L6.70494 22.5465C4.61359 20.5965 3.75 18.4164 3.75 15C3.75 8.7868 8.7868 3.75 15 3.75C21.2132 3.75 26.25 8.7868 26.25 15C26.25 21.2132 21.2132 26.25 15 26.25C13.7679 26.25 13.19 26.1388 12.0449 25.7547L11.0606 25.4246L7.5 27.2049V23.2879Z" fill="#0F0F0F"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M15 22.5C19.1421 22.5 22.5 19.1421 22.5 15C22.5 10.8579 19.1421 7.5 15 7.5C10.8579 7.5 7.5 10.8579 7.5 15C7.5 19.1421 10.8579 22.5 15 22.5ZM15 20C17.7614 20 20 17.7614 20 15C20 12.2386 17.7614 10 15 10C12.2386 10 10 12.2386 10 15C10 17.7614 12.2386 20 15 20Z" fill="#0F0F0F"/>
      <path d="M22.5 6.25C21.8096 6.25 21.25 6.80965 21.25 7.5C21.25 8.19035 21.8096 8.75 22.5 8.75C23.1904 8.75 23.75 8.19035 23.75 7.5C23.75 6.80965 23.1904 6.25 22.5 6.25Z" fill="#0F0F0F"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M2.06745 5.34508C1.25 6.94941 1.25 9.04961 1.25 13.25V16.75C1.25 20.9504 1.25 23.0506 2.06745 24.6549C2.7865 26.0661 3.93385 27.2135 5.34508 27.9325C6.94941 28.75 9.04961 28.75 13.25 28.75H16.75C20.9504 28.75 23.0506 28.75 24.6549 27.9325C26.0661 27.2135 27.2135 26.0661 27.9325 24.6549C28.75 23.0506 28.75 20.9504 28.75 16.75V13.25C28.75 9.04961 28.75 6.94941 27.9325 5.34508C27.2135 3.93385 26.0661 2.7865 24.6549 2.06745C23.0506 1.25 20.9504 1.25 16.75 1.25H13.25C9.04961 1.25 6.94941 1.25 5.34508 2.06745C3.93385 2.7865 2.7865 3.93385 2.06745 5.34508ZM16.75 3.75H13.25C11.1086 3.75 9.65281 3.75195 8.5276 3.84387C7.43155 3.93342 6.87105 4.09574 6.48005 4.29496C5.53924 4.77434 4.77434 5.53924 4.29496 6.48005C4.09574 6.87105 3.93342 7.43155 3.84387 8.5276C3.75195 9.65281 3.75 11.1086 3.75 13.25V16.75C3.75 18.8915 3.75195 20.3471 3.84387 21.4724C3.93342 22.5685 4.09574 23.129 4.29496 23.52C4.77434 24.4608 5.53924 25.2256 6.48005 25.705C6.87105 25.9042 7.43155 26.0666 8.5276 26.1561C9.65281 26.248 11.1086 26.25 13.25 26.25H16.75C18.8915 26.25 20.3471 26.248 21.4724 26.1561C22.5685 26.0666 23.129 25.9042 23.52 25.705C24.4608 25.2256 25.2256 24.4608 25.705 23.52C25.9042 23.129 26.0666 22.5685 26.1561 21.4724C26.248 20.3471 26.25 18.8915 26.25 16.75V13.25C26.25 11.1086 26.248 9.65281 26.1561 8.5276C26.0666 7.43155 25.9042 6.87105 25.705 6.48005C25.2256 5.53924 24.4608 4.77434 23.52 4.29496C23.129 4.09574 22.5685 3.93342 21.4724 3.84387C20.3471 3.75195 18.8915 3.75 16.75 3.75Z" fill="#0F0F0F"/>
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 60 60" fill="none">
      <path d="M43.4776 37.8329C41.0862 37.9401 36.1732 36.6106 35.6515 30.4348H31.0863V48.4476C31.0863 53.5941 27.0632 55.7972 24.3836 53.8418C20.9803 51.3586 23.2602 46.196 27.4993 46.8392V41.3711C24.2385 41.3711 17.3906 42.6577 17.3906 50.6991C17.3906 60.9923 28.5014 60.6707 31.0863 59.3141C35.2925 57.1067 36.3037 54.7156 36.3037 49.4126C36.3037 44.5877 36.3037 41.6928 36.3037 40.4062C37.3907 40.9423 40.3471 42.0787 43.4776 42.3361" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path d="M4.37679 8.63244C2.9691 7.14913 4.05194 4.94973 6.43416 5.00088C8.8164 5.05203 9.52024 7.66061 8.54569 9.60426C7.76605 11.1592 5.44157 11.6843 4.37679 11.7525V25H11.4693V11.1899H16.1255V13.4404C19.3741 9.60426 26.25 10.7807 26.25 16.2536V25H21.3774V18.1461C21.3774 15.026 19.9696 14.3866 18.3725 15.026C16.7752 15.6654 16.1255 16.8163 16.1255 19.169C16.1255 21.9515 16.1255 24.2158 16.1255 25" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 39 39" fill="none">
      <rect width="39" height="39" rx="19.5" fill="#C97A5A"/>
      <path d="M30.5231 25.7829C29.8364 25.2069 25.8088 22.6565 25.1394 22.7736C24.8251 22.8294 24.5846 23.0973 23.9411 23.8649C23.6436 24.2428 23.3167 24.5966 22.9637 24.9233C22.3169 24.767 21.6908 24.535 21.0984 24.2319C18.7753 23.1008 16.8985 21.2235 15.7681 18.9C15.465 18.3076 15.233 17.6815 15.0767 17.0347C15.4034 16.6817 15.7572 16.3549 16.1351 16.0573C16.9019 15.4138 17.1706 15.1749 17.2264 14.8591C17.3435 14.1881 14.7907 10.1621 14.2171 9.47536C13.9767 9.19093 13.7583 9 13.4786 9C12.6677 9 9 13.5351 9 14.1229C9 14.1708 9.07857 18.8921 15.0414 24.9586C21.1079 30.9214 25.8292 31 25.8771 31C26.4649 31 31 27.3323 31 26.5214C31 26.2417 30.8091 26.0233 30.5231 25.7829Z" fill="white"/>
      <path d="M25.4994 19.2142H27.0709C27.069 17.5477 26.4062 15.95 25.2278 14.7716C24.0494 13.5932 22.4517 12.9303 20.7852 12.9285V14.4999C22.0351 14.5011 23.2335 14.9982 24.1173 15.8821C25.0011 16.7659 25.4982 17.9643 25.4994 19.2142Z" fill="white"/>
      <path d="M29.428 19.2143H30.9994C30.9963 16.5062 29.9192 13.91 28.0043 11.9951C26.0894 10.0803 23.4932 9.00312 20.7852 9V10.5714C23.0766 10.5741 25.2733 11.4856 26.8936 13.1058C28.5139 14.7261 29.4253 16.9229 29.428 19.2143Z" fill="white"/>
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 39 39" fill="none">
      <rect width="39" height="39" rx="19.5" fill="#C97A5A"/>
      <path d="M29.455 15.6013H28.8525V22.2243C28.8525 23.2555 28.2521 24.1879 27.0484 24.1879H15.2559V24.5028C15.2559 25.4145 16.2928 26.3348 17.3576 26.3348H26.3736L29.8228 28.3628L29.3226 26.3348H29.455C30.5191 26.3348 30.9993 25.4166 30.9993 24.5028V17.1735C30.9993 16.2618 30.5191 15.6013 29.455 15.6013Z" fill="white"/>
      <path d="M25.2887 11H11.5919C10.3869 11 9 12.0706 9 13.1025V21.4035C9 22.3539 10.175 23.0401 11.3021 23.146L10.5686 25.9305L15.2687 23.1654H25.2887C26.4938 23.1654 27.6059 22.4347 27.6059 21.4035V13.1025C27.6059 12.0706 26.4931 11 25.2887 11Z" fill="white"/>
    </svg>
  );
}

function HomeIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M21.1942 8.29863L14.2413 1.34063C13.3808 0.482103 12.2152 0 11 0C9.78481 0 8.6192 0.482103 7.75867 1.34063L0.80576 8.29863C0.549484 8.55342 0.3463 8.85657 0.207986 9.19052C0.0696732 9.52446 -0.00101787 9.88256 1.10728e-05 10.244V19.2484C1.10728e-05 19.9781 0.289742 20.678 0.805467 21.1941C1.32119 21.7101 2.02066 22 2.75001 22H19.25C19.9793 22 20.6788 21.7101 21.1945 21.1941C21.7103 20.678 22 19.9781 22 19.2484V10.244C22.001 9.88256 21.9303 9.52446 21.792 9.19052C21.6537 8.85657 21.4505 8.55342 21.1942 8.29863ZM13.75 20.1656H8.25V16.5572C8.25 15.8275 8.53973 15.1276 9.05546 14.6115C9.57118 14.0955 10.2707 13.8056 11 13.8056C11.7293 13.8056 12.4288 14.0955 12.9445 14.6115C13.4603 15.1276 13.75 15.8275 13.75 16.5572V20.1656ZM20.1667 19.2484C20.1667 19.4916 20.0701 19.7249 19.8982 19.8969C19.7263 20.0689 19.4931 20.1656 19.25 20.1656H15.5833V16.5572C15.5833 15.3409 15.1004 14.1744 14.2409 13.3144C13.3814 12.4543 12.2156 11.9712 11 11.9712C9.78443 11.9712 8.61864 12.4543 7.7591 13.3144C6.89956 14.1744 6.41667 15.3409 6.41667 16.5572V20.1656H2.75001C2.50689 20.1656 2.27374 20.0689 2.10183 19.8969C1.92992 19.7249 1.83334 19.4916 1.83334 19.2484V10.244C1.83419 10.001 1.93068 9.76799 2.10193 9.59557L9.05484 2.64032C9.57156 2.1257 10.2709 1.83679 11 1.83679C11.7291 1.83679 12.4284 2.1257 12.9452 2.64032L19.8981 9.59832C20.0687 9.77007 20.1651 10.0019 20.1667 10.244V19.2484Z" fill={active ? '#C97A5A' : '#333333'}/>
    </svg>
  );
}

function VendorsIcon({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 48 24" fill="none">
      <path d="M23.4173 11.0833H13.334V3.75C13.334 3.02065 13.6237 2.32118 14.1394 1.80546C14.6552 1.28973 15.3546 1 16.084 1L23.4173 1V11.0833ZM15.1673 9.25H21.584V2.83333H16.084C15.8409 2.83333 15.6077 2.92991 15.4358 3.10182C15.2639 3.27373 15.1673 3.50689 15.1673 3.75V9.25Z" fill={active ? '#C97A5A' : '#333333'}/>
      <path d="M35.3333 11.0833H25.25V1H32.5833C33.3127 1 34.0122 1.28973 34.5279 1.80546C35.0436 2.32118 35.3333 3.02065 35.3333 3.75V11.0833ZM27.0833 9.25H33.5V3.75C33.5 3.50689 33.4034 3.27373 33.2315 3.10182C33.0596 2.92991 32.8264 2.83333 32.5833 2.83333H27.0833V9.25Z" fill={active ? '#C97A5A' : '#333333'}/>
      <path d="M23.4173 22.9998H16.084C15.3546 22.9998 14.6552 22.7101 14.1394 22.1944C13.6237 21.6787 13.334 20.9792 13.334 20.2498V12.9165H23.4173V22.9998ZM15.1673 14.7498V20.2498C15.1673 20.493 15.2639 20.7261 15.4358 20.898C15.6077 21.0699 15.8409 21.1665 16.084 21.1665H21.584V14.7498H15.1673Z" fill={active ? '#C97A5A' : '#333333'}/>
      <path d="M32.5833 22.9998H25.25V12.9165H35.3333V20.2498C35.3333 20.9792 35.0436 21.6787 34.5279 22.1944C34.0122 22.7101 33.3127 22.9998 32.5833 22.9998ZM27.0833 21.1665H32.5833C32.8264 21.1665 33.0596 21.0699 33.2315 20.898C33.4034 20.7261 33.5 20.493 33.5 20.2498V14.7498H27.0833V21.1665Z" fill={active ? '#C97A5A' : '#333333'}/>
    </svg>
  );
}

function PlannerIcon({ active }) {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
      <path d="M3.66727 5.43941C3.30588 5.44035 2.9479 5.37014 2.61403 5.23283C2.28015 5.09553 1.97702 4.89386 1.72216 4.63949L0.306875 3.38909C0.125274 3.22834 0.0154291 3.00256 0.00150495 2.76141C-0.0124192 2.52026 0.0707181 2.2835 0.232627 2.1032C0.394537 1.92291 0.621956 1.81385 0.864854 1.80003C1.10775 1.7862 1.34623 1.86874 1.52784 2.02949L2.9807 3.31629C3.06388 3.40902 3.16528 3.48387 3.27868 3.53623C3.39208 3.5886 3.51507 3.61737 3.64009 3.62078C3.76511 3.62419 3.88951 3.60217 4.00564 3.55606C4.12176 3.50995 4.22715 3.44074 4.31533 3.35269L7.61889 0.230336C7.79652 0.0733273 8.02868 -0.00898703 8.26631 0.000779531C8.50394 0.0105461 8.72845 0.111629 8.89241 0.282677C9.05637 0.453726 9.14694 0.681347 9.145 0.917464C9.14306 1.15358 9.04876 1.37971 8.88201 1.54808L5.5922 4.65496C5.339 4.90487 5.03867 5.10279 4.70837 5.23739C4.37808 5.37199 4.0243 5.44064 3.66727 5.43941ZM22 3.61933C22 3.37797 21.9034 3.1465 21.7315 2.97583C21.5596 2.80517 21.3265 2.70929 21.0834 2.70929H11.917C11.6739 2.70929 11.4407 2.80517 11.2688 2.97583C11.0969 3.1465 11.0004 3.37797 11.0004 3.61933C11.0004 3.86069 11.0969 4.09216 11.2688 4.26283C11.4407 4.43349 11.6739 4.52937 11.917 4.52937H21.0834C21.3265 4.52937 21.5596 4.43349 21.7315 4.26283C21.9034 4.09216 22 3.86069 22 3.61933ZM5.5922 11.9353L8.88201 8.8284C8.97383 8.74725 9.04827 8.64858 9.1009 8.53828C9.15353 8.42797 9.18327 8.30829 9.18835 8.18634C9.19344 8.06439 9.17376 7.94268 9.1305 7.82843C9.08723 7.71419 9.02126 7.60975 8.93651 7.52133C8.85176 7.43292 8.74996 7.36233 8.63718 7.31378C8.52439 7.26522 8.40291 7.23968 8.27998 7.23869C8.15704 7.23769 8.03517 7.26126 7.92159 7.30798C7.80802 7.35471 7.70508 7.42363 7.61889 7.51066L4.31899 10.633C4.1445 10.7987 3.91237 10.8911 3.67093 10.8911C3.4295 10.8911 3.19737 10.7987 3.02287 10.633L1.56542 9.1906C1.39254 9.02483 1.16099 8.9331 0.920654 8.93518C0.680315 8.93725 0.450411 9.03296 0.280459 9.20169C0.110507 9.37041 0.0141053 9.59867 0.0120168 9.83727C0.00992831 10.0759 0.10232 10.3058 0.269293 10.4774L1.72216 11.9198C2.23518 12.4293 2.93021 12.7168 3.65581 12.7197C4.3814 12.7225 5.07874 12.4406 5.59587 11.9353H5.5922ZM22 10.8997C22 10.6583 21.9034 10.4268 21.7315 10.2562C21.5596 10.0855 21.3265 9.98962 21.0834 9.98962H11.917C11.6739 9.98962 11.4407 10.0855 11.2688 10.2562C11.0969 10.4268 11.0004 10.6583 11.0004 10.8997C11.0004 11.141 11.0969 11.3725 11.2688 11.5432C11.4407 11.7138 11.6739 11.8097 11.917 11.8097H21.0834C21.3265 11.8097 21.5596 11.7138 21.7315 11.5432C21.9034 11.3725 22 11.141 22 10.8997ZM22 18.18C22 17.9386 21.9034 17.7072 21.7315 17.5365C21.5596 17.3658 21.3265 17.2699 21.0834 17.2699H11.917C11.6739 17.2699 11.4407 17.3658 11.2688 17.5365C11.0969 17.7072 11.0004 17.9386 11.0004 18.18C11.0004 18.4213 11.0969 18.6528 11.2688 18.8235C11.4407 18.9942 11.6739 19.09 11.917 19.09H21.0834C21.3265 19.09 21.5596 18.9942 21.7315 18.8235C21.9034 18.6528 22 18.4213 22 18.18Z" fill={active ? '#C97A5A' : '#333333'}/>
    </svg>
  );
}

function ChatsIcon({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M10.0391 21.6339L8.62164 22.6351C8.34789 22.8301 7.98789 22.8526 7.68789 22.6988C7.38789 22.5451 7.20039 22.2376 7.20039 21.9001V19.2001H6.00039C4.01289 19.2001 2.40039 17.5876 2.40039 15.6001V7.2001C2.40039 5.2126 4.01289 3.6001 6.00039 3.6001H18.0004C19.9879 3.6001 21.6004 5.2126 21.6004 7.2001V15.6001C21.6004 17.5876 19.9879 19.2001 18.0004 19.2001H13.4854L10.0391 21.6339ZM18.0004 17.4001C18.9941 17.4001 19.8004 16.5938 19.8004 15.6001V7.2001C19.8004 6.20635 18.9941 5.4001 18.0004 5.4001H6.00039C5.00664 5.4001 4.20039 6.20635 4.20039 7.2001V15.6001C4.20039 16.5938 5.00664 17.4001 6.00039 17.4001H8.10039C8.49039 17.4001 8.82414 17.6476 8.94789 17.9963C8.98164 18.0901 9.00039 18.1913 9.00039 18.3001V20.1638L12.4466 17.7301H18.0004Z" fill={active ? '#C97A5A' : 'black'}/>
    </svg>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg width="39" height="39" viewBox="0 0 39 39" fill="none">
      <circle cx="19.5" cy="19.5" r="19.5" fill="black" fillOpacity="0.33"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M20.5355 12.4613C22.7924 10.0204 26.4927 10.0121 28.7572 12.4613C31.0184 14.9068 31.0185 18.9079 28.7574 21.3534C25.8706 24.4755 22.9843 27.5973 20.0976 30.7194C19.9382 30.8918 19.736 30.9802 19.5011 30.9802C19.2662 30.9802 19.064 30.8918 18.9046 30.7194C16.0179 27.5974 13.1313 24.4755 10.2446 21.3535C7.98358 18.9082 7.98358 14.9069 10.2446 12.4616C12.5057 10.0161 16.2054 10.0161 18.4664 12.4614L19.5009 13.5802L20.5355 12.4613Z" fill="white"/>
    </svg>
  );
}

function DiscountBadge() {
  return (
    <div className="discount-badge-wrapper">
      <div className="discount-badge-tag">
        <span>20%<br />OFF</span>
      </div>
      <div className="discount-badge-notch" />
    </div>
  );
}

function ServiceItem({ service }) {
  if (service.compact) {
    return (
      <div className="service-item service-item--compact">
        <span className="service-compact-name">{service.name}</span>
        <span className="service-price">{service.price}</span>
      </div>
    );
  }

  return (
    <div className="service-card-outer">
      <div className="service-card-inner">
        <div className="service-img-box">
          <img src={service.img} alt={service.name} className="service-thumb" />
        </div>
        <div className="service-info">
          <span className="service-name">{service.name}</span>
          {service.category && <span className="service-category">{service.category}</span>}
        </div>
        <div className="service-right">
          <span className="service-price">{service.price}</span>
          {service.viewDetail && (
            <button className="view-detail-btn">view detail</button>
          )}
        </div>
      </div>
    </div>
  );
}

function PortfolioTab({ onImageClick }) {
  return (
    <div className="portfolio-grid">
      {portfolioImages.map((src, i) => (
        <button key={i} className="portfolio-img-btn" onClick={() => onImageClick(src)}>
          <img src={src} alt={`Portfolio ${i + 1}`} className="portfolio-img" />
        </button>
      ))}
    </div>
  );
}

function ReviewsTab() {
  return (
    <div className="reviews-container">
      <div className="write-review-row">
        <div className="write-review-icon-box">
          <div className="write-review-checkbox" />
        </div>
        <span className="write-review-label">Write a reviews</span>
        <div className="tap-to-rate">
          {[1,2,3,4,5].map(i => (
            <StarIcon key={i} filled={false} size={14} />
          ))}
          <span className="tap-label">Tap to rate</span>
        </div>
      </div>
      <div className="reviews-divider" />
      {REVIEWS.map((review, idx) => (
        <div key={review.id}>
          <div className="review-item">
            <div className="review-header">
              <img src={review.avatar} alt={review.name} className="reviewer-avatar" />
              <span className="reviewer-name">{review.name}</span>
              <div className="reviewer-rating">
                <StarIcon size={16} />
                <span className="reviewer-rating-score">({review.rating})</span>
              </div>
            </div>
            <p className="review-title">{review.title}</p>
            <p className="review-body">{review.body}</p>
          </div>
          {idx < REVIEWS.length - 1 && <div className="reviews-divider" />}
        </div>
      ))}
    </div>
  );
}

function FAQsTab() {
  return (
    <div className="faqs-container">
      <p className="faqs-empty">No FAQs available at this time.</p>
    </div>
  );
}

function Lightbox({ src, onClose }) {
  if (!src) return null;
  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>✕</button>
        <img src={src.replace('width=168', 'width=600')} alt="Portfolio" className="lightbox-img" />
      </div>
    </div>
  );
}

export default function VendorProfile() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeNav, setActiveNav] = useState(1);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  const renderTabContent = () => {
    switch (activeTab) {
      case 0: return (
        <div className="services-list">
          {SERVICES.map(s => <ServiceItem key={s.id} service={s} />)}
        </div>
      );
      case 1: return <PortfolioTab onImageClick={setLightboxSrc} />;
      case 2: return <ReviewsTab />;
      case 3: return <FAQsTab />;
      default: return null;
    }
  };

  return (
    <div className="phone-shell">
      {/* Hero */}
      <div className="hero-section" style={{ backgroundImage: `url(${HERO_IMG})` }}>
        <div className="hero-status-bar">
          <span className="hero-time">9:41</span>
        </div>
        <div className="hero-controls">
          <button className="back-btn">←</button>
          <button className="favorite-btn">
            <HeartIcon />
          </button>
        </div>
      </div>

      {/* Fade gradient + scrollable content */}
      <div className="content-gradient">
        {/* Profile card */}
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-title-group">
              <h1 className="vendor-name">Elegant Wedding</h1>
              <p className="vendor-location">Dar es salaam</p>
            </div>
            <div className="contact-actions">
              <button className="contact-action-btn">
                <ChatIcon />
              </button>
              <button className="contact-action-btn">
                <PhoneIcon />
              </button>
            </div>
          </div>

          <div className="social-links">
            <button className="social-btn"><WhatsAppIcon /></button>
            <button className="social-btn"><InstagramIcon /></button>
            <button className="social-btn"><TikTokIcon /></button>
            <button className="social-btn"><LinkedInIcon /></button>
          </div>

          <div className="divider" />

          <div className="description-section">
            <h2 className="section-label">Description</h2>
            <p className="description-text">
              +6 Years Experience , Real moments , Real emotions ,beautiful and Amaizing&nbsp; memories Captured .......
              <span className="more-link">more</span>
            </p>
          </div>

          <div className="divider" />

          <div className="rating-price-row">
            <div className="rating-group">
              <StarIcon size={20} />
              <span className="rating-score">(4.9)</span>
            </div>
            <p className="starting-price">
              Starting from <strong>TZs 500,000</strong>
            </p>
          </div>

          <div className="deals-section">
            <h2 className="section-label">Deals</h2>
            <div className="deal-card">
              <img src={CAMERA_IMG} alt="Photography" className="deal-img" />
              <div className="deal-info">
                <span className="deal-name">Pixel Photography</span>
                <span className="deal-category">Photography</span>
              </div>
              <DiscountBadge />
            </div>
          </div>

          <div className="dots-indicator">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
          </div>
        </div>

        {/* Tab panel */}
        <div className="tab-panel">
          <div className="tab-bar">
            {TABS.map((tab, i) => (
              <button
                key={tab}
                className={`tab-btn${activeTab === i ? ' tab-btn--active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="tab-content">
            {renderTabContent()}
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <nav className="bottom-nav">
        {[
          { label: 'Home', icon: <HomeIcon active={activeNav === 0} /> },
          { label: 'Vendors', icon: <VendorsIcon active={activeNav === 1} /> },
          { label: 'Planner', icon: <PlannerIcon active={activeNav === 2} /> },
          { label: 'Chats', icon: <ChatsIcon active={activeNav === 3} /> },
        ].map(({ label, icon }, i) => (
          <button
            key={label}
            className={`nav-item${activeNav === i ? ' nav-item--active' : ''}`}
            onClick={() => setActiveNav(i)}
          >
            {icon}
            <span className="nav-label">{label}</span>
          </button>
        ))}
      </nav>

      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </div>
  );
}
