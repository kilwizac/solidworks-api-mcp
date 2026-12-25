---
type: event
interface: DSldWorksEvents_PromptForMultipleFileNamesNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [file-io]
---

# DSldWorksEvents_PromptForMultipleFileNamesNotifyEventHandler

Fired when any dependent documents are missing from the file being opened.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_PromptForMultipleFileNamesNotifyEventHandler(System.Int32 openOrSave, ref System.Object suggestedFileNames, ref System.Object DocTypes, System.Int32 cause)
```

## Parameters

- `openOrSave` (System.Int32):

  - 0 = save
  - 1 = open
- `suggestedFileNames` (System.Object): Array of names of the missing SOLIDWORKS documents
- `DocTypes` (System.Object): Types of the missing documents as defined in swDocumentTypes_e
- `cause` (System.Int32): Cause as defined in swPrompForFilenameCause_e

## Remarks

Use this event with the ISldWorks::SetMultipleFilenamesPrompt method.

If developing a C++ application, use swAppPromptForMultipleFileNameNotify to register for this notification.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1
