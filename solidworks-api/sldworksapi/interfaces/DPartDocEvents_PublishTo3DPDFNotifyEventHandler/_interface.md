---
type: event
interface: DPartDocEvents_PublishTo3DPDFNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [parts]
---

# DPartDocEvents_PublishTo3DPDFNotifyEventHandler

Fired when publishing a part document to SOLIDWORKS MBD 3D PDF.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_PublishTo3DPDFNotifyEventHandler(System.String Path)
```

## Parameters

- `Path` (System.String): Path where SOLIDWORKS MBD 3D PDF is saved

## Remarks

If developing a C++ application, use swPartPublishTo3DPDFNotify to register for this notification.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Fire Notification When Publishing Part to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_CSharp.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_VBNET.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_VB.htm)
