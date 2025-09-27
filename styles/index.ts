import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  
  header: {
    backgroundColor: '#ffffff',
    paddingTop: 70,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 5,
  },
  
  subtitle: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    fontWeight: '400',
  },
  
  content: {
    flex: 1,
    padding: 20,
  },
  
  inputSection: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  sectionTitle: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  
  instructionText: {
    fontSize: 15,
    textAlign: 'center',
    color: '#666666',
    marginBottom: 15,
    lineHeight: 20,
  },
  
  input: {
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#333333',
    backgroundColor: '#fafafa',
    marginBottom: 20,
    minHeight: 100,
  },
  
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  buttonDisabled: {
    backgroundColor: '#cccccc',
  },
  
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  
  emptyResponse: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  emptyText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
  },
  
  resultSection: {
    gap: 15,
  },
  
  motivationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759',
  },
  
  exercisesCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 15,
  },
  
  motivationText: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  
  exerciseItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  
  exerciseNumber: {
    width: 24,
    height: 24,
    backgroundColor: '#007AFF',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 24,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 12,
  },
  
  exerciseName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  
  exerciseDetails: {
    flexDirection: 'row',
    marginLeft: 36,
  },
  
  detailItem: {
    flexDirection: 'row',
    marginRight: 20,
    alignItems: 'center',
  },
  
  detailLabel: {
    fontSize: 14,
    color: '#666666',
    marginRight: 5,
  },
  
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  
  secondaryButton: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dddddd',
    marginTop: 10,
  },
  
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
});