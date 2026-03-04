import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from '../models/Question.js';
import CareerCluster from '../models/CareerCluster.js';
import DimensionMap from '../models/DimensionMap.js';
import User from '../models/User.js';

dotenv.config();

const questions = [
    // INTEREST CATEGORY
    {
        questionNumber: 1,
        category: 'interest',
        text: 'I enjoy solving complex logic puzzles or mathematical problems.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 2,
        category: 'interest',
        text: 'I like working outdoors with plants or animals.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 3,
        category: 'interest',
        text: 'I enjoy helping people and listening to their concerns.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 4,
        category: 'interest',
        text: 'I like to lead groups and make important decisions.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 5,
        category: 'interest',
        text: 'I enjoy expressing myself through art, music, or writing.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 6,
        category: 'interest',
        text: 'I like working with data, numbers, and spreadsheets.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 7,
        category: 'interest',
        text: 'I enjoy repairing gadgets, machinery, or building things.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 8,
        category: 'interest',
        text: 'I like to conduct research and explore new theories.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 9,
        category: 'interest',
        text: 'I enjoy learning about different cultures and history.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 10,
        category: 'interest',
        text: 'I like to negotiate and sell products or services.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 11,
        category: 'interest',
        text: 'I enjoy following a strict routine and set of rules.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 12,
        category: 'interest',
        text: 'I like to perform on stage or speak in public.',
        dimension: 'interest',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },

    // APTITUDE CATEGORY
    {
        questionNumber: 13,
        category: 'aptitude',
        text: 'I can quickly understand and solve mathematical problems.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 14,
        category: 'aptitude',
        text: 'I have a strong command over language and writing.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 15,
        category: 'aptitude',
        text: 'I can easily visualize 3D objects and spatial relationships.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 16,
        category: 'aptitude',
        text: 'I am good at spotting patterns or inconsistencies in data.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 17,
        category: 'aptitude',
        text: 'I can learn new software or tools very rapidly.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 18,
        category: 'aptitude',
        text: 'I am skilled at fixing mechanical or electronic things.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 19,
        category: 'aptitude',
        text: 'I have a very sharp memory for facts and details.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 20,
        category: 'aptitude',
        text: 'I can easily persuade people to see my point of view.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 21,
        category: 'aptitude',
        text: 'I am good at organizing complex schedules or events.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 22,
        category: 'aptitude',
        text: 'I have strong observational skills and notice small details.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 23,
        category: 'aptitude',
        text: 'I can easily explain complex ideas to others.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 24,
        category: 'aptitude',
        text: 'I am good at creative thinking and problem solving.',
        dimension: 'aptitude',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },

    // PERSONALITY CATEGORY
    {
        questionNumber: 25,
        category: 'personality',
        text: 'I am generally an extroverted and outgoing person.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 26,
        category: 'personality',
        text: 'I am very organized and like to keep things in order.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 27,
        category: 'personality',
        text: 'I remain calm even under significant pressure.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 28,
        category: 'personality',
        text: 'I am very empathetic and sensitive to others emotions.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 29,
        category: 'personality',
        text: 'I am always looking for new and exciting experiences.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 30,
        category: 'personality',
        text: 'I prefer working alone rather than in a large group.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 5 },
            { value: '2', label: 'Disagree', weight: 4 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 2 },
            { value: '5', label: 'Strongly Agree', weight: 1 }
        ]
    },
    {
        questionNumber: 31,
        category: 'personality',
        text: 'I am very detail-oriented and strive for perfection.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 32,
        category: 'personality',
        text: 'I am generally a very optimistic person.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 33,
        category: 'personality',
        text: 'I am very persistent and do not give up easily.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 34,
        category: 'personality',
        text: 'I am naturally curious about how things work.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 35,
        category: 'personality',
        text: 'I enjoy being the center of attention.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 36,
        category: 'personality',
        text: 'I am very patient with difficult tasks or people.',
        dimension: 'personality',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },

    // VALUES CATEGORY
    {
        questionNumber: 37,
        category: 'values',
        text: 'Earning a high salary is my top priority.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 38,
        category: 'values',
        text: 'Helping others is more important to me than money.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 39,
        category: 'values',
        text: 'Having a good work-life balance is essential for me.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 40,
        category: 'values',
        text: 'I want to work for a company with a strong moral mission.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 41,
        category: 'values',
        text: 'Job security is very important to me.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 42,
        category: 'values',
        text: 'I want to be in a position of power and influence.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 43,
        category: 'values',
        text: 'I value creativity and innovation in my work.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 44,
        category: 'values',
        text: 'I want to work in a collaborative and diverse team.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 45,
        category: 'values',
        text: 'Constant learning and growth are my primary goals.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 46,
        category: 'values',
        text: 'I want my work to have a positive impact on society.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 47,
        category: 'values',
        text: 'I appreciate a clear structure and organized hierarchy.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 48,
        category: 'values',
        text: 'I prefer a job with a lot of variety and different tasks.',
        dimension: 'values',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },

    // ACADEMIC CATEGORY
    {
        questionNumber: 49,
        category: 'academic',
        text: 'I consistently perform well in Mathematics.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 50,
        category: 'academic',
        text: 'I enjoy reading and analyzing literary works.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 51,
        category: 'academic',
        text: 'I find Science subjects (Physics/Chemistry/Biology) fascinating.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 52,
        category: 'academic',
        text: 'I have a strong interest in History and Social Studies.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 53,
        category: 'academic',
        text: 'I excel in creative and artistic subjects.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 54,
        category: 'academic',
        text: 'I enjoy learning new languages and communication skills.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 55,
        category: 'academic',
        text: 'I am good at computer science and logical reasoning.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 56,
        category: 'academic',
        text: 'I have a keen interest in Economics and Finance.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 57,
        category: 'academic',
        text: 'I enjoy laboratory work and hands-on experiments.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 58,
        category: 'academic',
        text: 'I am good at Geography and understanding the world.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 59,
        category: 'academic',
        text: 'I find Psychology and human behavior very interesting.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    },
    {
        questionNumber: 60,
        category: 'academic',
        text: 'I excel in public speaking and presentation assignments.',
        dimension: 'academic',
        type: 'likert',
        options: [
            { value: '1', label: 'Strongly Disagree', weight: 1 },
            { value: '2', label: 'Disagree', weight: 2 },
            { value: '3', label: 'Neutral', weight: 3 },
            { value: '4', label: 'Agree', weight: 4 },
            { value: '5', label: 'Strongly Agree', weight: 5 }
        ]
    }
];

const careerClusters = [
    {
        name: 'Software Development',
        description: 'Design, develop, and maintain software systems and applications.',
        icon: 'code',
        color: '#3B82F6',
        skills: ['Programming', 'Algorithms', 'System Design', 'Problem Solving'],
        qualifications: ['B.Tech CS', 'BCA/MCA', 'BS Computer Science'],
        entranceExams: ['JEE Mains', 'JEE Advanced', 'BITSAT'],
        topColleges: ['IIT Bombay', 'MIT', 'Stanford'],
        averageSalary: { min: 60000, max: 150000, currency: 'USD' },
        jobMarketOutlook: 'rapidly-growing',
        stream: 'science',
        relatedDimensions: {
            interest: ['logic', 'technology'],
            aptitude: ['Logical Reasoning', 'Math'],
            personality: ['Persistent', 'Detail-oriented'],
            values: ['Innovation', 'High Salary'],
            academic: ['Computer Science', 'Mathematics']
        }
    },
    {
        name: 'Medicine & Healthcare',
        description: 'Diagnosing and treating illnesses, and promoting health and wellness.',
        icon: 'medical',
        color: '#EF4444',
        skills: ['Anatomy', 'Clinical Diagnosis', 'Patient Care', 'Resilience'],
        qualifications: ['MBBS', 'MD', 'Nursing degree'],
        entranceExams: ['NEET', 'AIIMS', 'MCAT'],
        topColleges: ['AIIMS Delhi', 'Johns Hopkins', 'Harvard'],
        averageSalary: { min: 80000, max: 250000, currency: 'USD' },
        jobMarketOutlook: 'growing',
        stream: 'science',
        relatedDimensions: {
            interest: ['Helping', 'Biology'],
            aptitude: ['Sharp Memory', 'Observation'],
            personality: ['Empathetic', 'Patient'],
            values: ['Moral Mission', 'Stability'],
            academic: ['Biology', 'Chemistry']
        }
    },
    {
        name: 'Business & Finance',
        description: 'Managing financial operations, investments, and business strategies.',
        icon: 'business',
        color: '#10B981',
        skills: ['Financial Analysis', 'Accounting', 'Strategic Planning', 'Leadership'],
        qualifications: ['MBA', 'CFA', 'B.Com'],
        entranceExams: ['CAT', 'GMAT', 'IPMAT'],
        topColleges: ['IIM Ahmedabad', 'Wharton', 'LSE'],
        averageSalary: { min: 55000, max: 180000, currency: 'USD' },
        jobMarketOutlook: 'stable',
        stream: 'commerce',
        relatedDimensions: {
            interest: ['Data', 'Management'],
            aptitude: ['Math', 'Persuasion'],
            personality: ['Outgoing', 'Organized'],
            values: ['Power', 'High Salary'],
            academic: ['Economics', 'Finance']
        }
    },
    {
        name: 'Creative Arts & Design',
        description: 'Creating visual content, artistic works, and innovative design solutions.',
        icon: 'design',
        color: '#8B5CF6',
        skills: ['Graphic Design', 'Visual Communication', 'Creativity', 'Adobe Suite'],
        qualifications: ['BFA', 'B.Des', 'Architecture'],
        entranceExams: ['NID DAT', 'UCEED', 'NATA'],
        topColleges: ['NID Ahmedabad', 'RISD', 'Parsons'],
        averageSalary: { min: 40000, max: 110000, currency: 'USD' },
        jobMarketOutlook: 'stable',
        stream: 'arts',
        relatedDimensions: {
            interest: ['Art', 'Creativity'],
            aptitude: ['Visual-Spatial', 'Creative Thinking'],
            personality: ['Imaginative', 'Optimistic'],
            values: ['Creativity', 'Variety'],
            academic: ['Fine Arts', 'Design']
        }
    },
    {
        name: 'Law & Public Policy',
        description: 'Interpreting laws, representing clients, and developing public policies.',
        icon: 'law',
        color: '#F59E0B',
        skills: ['Legal Research', 'Advocacy', 'Critical Thinking', 'Public Speaking'],
        qualifications: ['LLB', 'LLM', 'Juris Doctor'],
        entranceExams: ['CLAT', 'LSAT', 'AILET'],
        topColleges: ['NLSIU Bangalore', 'Oxford', 'Yale'],
        averageSalary: { min: 70000, max: 200000, currency: 'USD' },
        jobMarketOutlook: 'stable',
        stream: 'arts',
        relatedDimensions: {
            interest: ['Research', 'Debating'],
            aptitude: ['Language', 'Persuasion'],
            personality: ['Persistent', 'Calm'],
            values: ['Power', 'Moral Mission'],
            academic: ['History', 'Social Studies']
        }
    }
];

const dimensionMaps = [
    {
        dimensionName: 'interest',
        description: 'Measures what activities and topics a user enjoys.',
        subdimensions: [
            { name: 'Realistic', description: 'Working with hands/tools', weight: 20 },
            { name: 'Investigative', description: 'Research and science', weight: 20 },
            { name: 'Artistic', description: 'Creative expression', weight: 20 },
            { name: 'Social', description: 'Helping and teaching', weight: 20 },
            { name: 'Enterprising', description: 'Leading and selling', weight: 20 },
            { name: 'Conventional', description: 'Organizing and rules', weight: 20 }
        ],
        benchmarks: { low: 20, medium: 40, high: 60 }
    },
    {
        dimensionName: 'aptitude',
        description: 'Measures natural abilities and cognitive skills.',
        subdimensions: [
            { name: 'Numerical', description: 'Math and data', weight: 25 },
            { name: 'Verbal', description: 'Language and writing', weight: 25 },
            { name: 'Spatial', description: '3D and visual', weight: 25 },
            { name: 'Logical', description: 'Pattern recognition', weight: 25 }
        ],
        benchmarks: { low: 20, medium: 40, high: 60 }
    },
    {
        dimensionName: 'personality',
        description: 'Measures behavioral traits and temperamental tendencies.',
        subdimensions: [
            { name: 'Extraversion', description: 'Social energy', weight: 20 },
            { name: 'Conscientiousness', description: 'Organization', weight: 20 },
            { name: 'Emotional Stability', description: 'Calmness', weight: 20 },
            { name: 'Agreeableness', description: 'Empathy', weight: 20 },
            { name: 'Openness', description: 'Curiosity', weight: 20 }
        ],
        benchmarks: { low: 20, medium: 40, high: 60 }
    },
    {
        dimensionName: 'values',
        description: 'Measures what is important to the user in a career.',
        subdimensions: [
            { name: 'Achievement', description: 'Success and money', weight: 25 },
            { name: 'Independence', description: 'Autonomy', weight: 25 },
            { name: 'Relationships', description: 'Helping people', weight: 25 },
            { name: 'Support', description: 'Stability and management', weight: 25 }
        ],
        benchmarks: { low: 20, medium: 40, high: 60 }
    },
    {
        dimensionName: 'academic',
        description: 'Measures academic performance and subject affinity.',
        subdimensions: [
            { name: 'STEM', description: 'Math and Science', weight: 40 },
            { name: 'Humanities', description: 'Arts and Social Studies', weight: 30 },
            { name: 'Vocational', description: 'Applied skills', weight: 30 }
        ],
        benchmarks: { low: 20, medium: 40, high: 60 }
    }
];

const seedDB = async () => {
    try {
        const MONGODB_URI = process.env.MONGODB_URI;
        if (!MONGODB_URI) {
            throw new Error('MONGODB_URI is not defined in environment variables');
        }

        await mongoose.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Question.deleteMany({});
        await CareerCluster.deleteMany({});
        await DimensionMap.deleteMany({});

        console.log('Existing data cleared.');

        // Seed Data
        const seededQuestions = await Question.insertMany(questions);
        console.log(`${seededQuestions.length} questions seeded.`);

        const seededCareers = await CareerCluster.insertMany(careerClusters);
        console.log(`${seededCareers.length} career clusters seeded.`);

        const seededDimensions = await DimensionMap.insertMany(dimensionMaps);
        console.log(`${seededDimensions.length} dimension maps seeded.`);

        // Create a Test User
        const testUser = await User.create({
            name: 'Test Student',
            email: 'student@example.com',
            password: 'password123', // Note: In a real app, hash this or use the model's pre-save hook if implemented
            role: 'student'
        });
        console.log('Test user created: email: student@example.com, password: password123');

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error(`Error seeding database: ${error.message}`);
        process.exit(1);
    }
};

seedDB();
