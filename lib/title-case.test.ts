import { describe, expect, it } from "vitest";
import { toTitleCase } from "./title-case";

describe("toTitleCase", () => {
  it.each([
    ["Find your next place to build.", "Find Your Next Place to Build."],
    ["Residential stands for sale in Harare & across Zimbabwe", "Residential Stands for Sale in Harare & Across Zimbabwe"],
    ["Ready for a better move?", "Ready for a Better Move?"],
    ["Property decisions, made clearer.", "Property Decisions, Made Clearer."],
    ["Five ways we connect you to property opportunity.", "Five Ways We Connect You to Property Opportunity."],
    ["How we can help", "How We Can Help"],
    ["Guidance from enquiry to completion", "Guidance from Enquiry to Completion"],
    ["Explore developments", "Explore Developments"],
    ["Chat with our team", "Chat with Our Team"],
    ["Get directions", "Get Directions"],
    ["No developments listed yet", "No Developments Listed Yet"],
    ["Long-term value", "Long-Term Value"],
    ["Property for", "Property For"],
    ["What is it for", "What Is It For"],
    ["a tale of two cities", "A Tale of Two Cities"],
    ["Residential Stands for Sale | Amata Properties", "Residential Stands for Sale | Amata Properties"],
    ["Frequently asked questions: the basics", "Frequently Asked Questions: The Basics"],
    ["FAQ about WhatsApp", "FAQ About WhatsApp"],
    ["", ""],
  ])("%s", (input, expected) => {
    expect(toTitleCase(input)).toBe(expected);
  });
});
