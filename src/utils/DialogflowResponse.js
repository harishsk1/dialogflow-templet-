/**
 * @description Utility class to build Dialogflow CX webhook responses.
 * Provides helper methods to return consistent responses to Dialogflow.
 */
class DialogflowResponse {
  constructor() {
    this.response = {
      fulfillment_response: {
        messages: [],
      },
    };
  }

  /**
   * Add a plain text response
   * @param {string} text
   * @returns {DialogflowResponse}
   */
  setText(text) {
    if (text) {
      this.response.fulfillment_response.messages.push({
        text: { text: [text] },
      });
    }
    return this;
  }

  /**
   * Add a JSON payload
   * @param {object} payload
   * @returns {DialogflowResponse}
   */
  setPayload(payload) {
    if (payload && typeof payload === "object") {
      this.response.fulfillment_response.messages.push({
        payload,
      });
    }
    return this;
  }

  /**
   * Set session parameters (e.g., store values across turns)
   * @param {object} parameters
   * @returns {DialogflowResponse}
   */
  setParameters(parameters = {}) {
    this.response.session_info = {
      parameters,
    };
    return this;
  }

  /**
   * Compile and return final response
   * @returns {object}
   */
  build() {
    return this.response;
  }
}

export { DialogflowResponse };
