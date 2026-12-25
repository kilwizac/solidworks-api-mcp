---
type: event
interface: DSldWorksEvents_PromptForFilenameNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [file-io]
---

# DSldWorksEvents_PromptForFilenameNotifyEventHandler

Fired when a dependent document is missing from the file being opened.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_PromptForFilenameNotifyEventHandler(System.Int32 openOrSave, System.String suggestedFileName, System.Int32 DocType, System.Int32 cause)
```

## Parameters

- `openOrSave` (System.Int32):

  - 0 = save
  - 1 = open
- `suggestedFileName` (System.String): Name of the missing SOLIDWORKS document
- `DocType` (System.Int32): Type of the missing document as defined in swDocumentTypes_e
- `cause` (System.Int32): Cause as defined in swPrompForFilenameCause_e

## Remarks

Use this event with the ISldWorks::SetPromptFilename2 method, not with the ISldWorks::SetMissingReferencePathName method.

An example of a good use for this event is when you are mirroring an assembly. If you want to create new files for the mirrored components, use this notification to specify the new filename. This is useful when you want to choose filenames for the newly created components during the mirroring process.

If developing a C++ application, use swAppPromptForFileNameNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
