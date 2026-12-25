---
type: event
interface: DSldWorksEvents_FileNewNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [file-io]
---

# DSldWorksEvents_FileNewNotify2EventHandler

Post-notifies the user program when a new file is created.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_FileNewNotify2EventHandler(System.Object NewDoc, System.Int32 DocType, System.String TemplateName)
```

## Parameters

- `NewDoc` (System.Object): New document
- `DocType` (System.Int32): Type of document as defined in swDocumentTypes_e
- `TemplateName` (System.String): Template name of the new document

## Remarks

If your add-in wants to use the Dispatch pointer to the new document, then your add-in must increment the reference count using AddRef. When your add-in is done with the new document, it must decrement the reference count using Release.

If developing a C++ application, use swAppFileNewNotify2 to register for this notification.

## Availability

SoildWorks 2001Plus FCS, Revision Number 10.0

## Examples

- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)
