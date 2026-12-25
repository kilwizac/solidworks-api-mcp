---
type: event
interface: DModelViewEvents_PrintNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [ui]
---

# DModelViewEvents_PrintNotify2EventHandler

Notifies the user program when a document is printed.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_PrintNotify2EventHandler(System.Int64 pDC, System.Boolean bPreview)
```

## Parameters

- `pDC` (System.Int64): Pointer to the printer device context used to print the document (see Remarks)
- `bPreview` (System.Boolean): True to preview the document, false to not

## Remarks

Always return S_OK in the swViewPrintNotify2 event handler.

If developing a C++ application, use swViewPrintNotify2 to register for this notification.

pDC is the address of an MFC CDC instance, and it can be cast to a CDC*. C++ applications wanting to use this CDC* need to dynamically link to the MFC DLLs and use the same version of the Visual C++ compiler that SOLIDWORKS uses.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
