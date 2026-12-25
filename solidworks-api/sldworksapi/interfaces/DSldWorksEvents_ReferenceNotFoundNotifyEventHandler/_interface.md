---
type: event
interface: DSldWorksEvents_ReferenceNotFoundNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSldWorksEvents_ReferenceNotFoundNotifyEventHandler

Notifies the user program before SOLIDWORKS displays a dialog box prompting the end-user to browse for the referenced file.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_ReferenceNotFoundNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and filename of the referenced file

## Remarks

Use this event with ISldWorks::SetMissingReferencePathName. Returning S_false from your event handler successfully replaces the specified fileName with the filename specified in the call to ISldWorks::SetMissingReferencePathName.

This event is generated when a document is opened and one of its dependencies is not found.

If developing a C++ application, use swAppReferenceNotFoundNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Example on the help page of DSldWorksEvents_ReferenceNotFoundNotifyEventHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.DSldWorksEvents_ReferenceNotFoundNotifyEventHandler.html)
