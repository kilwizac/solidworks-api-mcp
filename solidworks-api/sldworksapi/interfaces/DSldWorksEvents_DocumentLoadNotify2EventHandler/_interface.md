---
type: event
interface: DSldWorksEvents_DocumentLoadNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# DSldWorksEvents_DocumentLoadNotify2EventHandler

Post-notifies the user program when a SOLIDWORKS document is loaded.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_DocumentLoadNotify2EventHandler(System.String docTitle, System.String docPath)
```

## Parameters

- `docTitle` (System.String): Document title
- `docPath` (System.String): Document path

## Remarks

This event is fired for documents referenced by assemblies and drawings. Client code should expect multiple calls to this event handler when an assembly or drawing is loaded.

If developing a C++ application, use swAppDocumentLoadNotify2 to register for this notification.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)
