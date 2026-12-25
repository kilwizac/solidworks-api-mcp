---
type: event
interface: DPartDocEvents_ConvertToBodiesPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [parts]
---

# DPartDocEvents_ConvertToBodiesPostNotifyEventHandler

Fired after the Convert to Bodies dialog closes.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_ConvertToBodiesPostNotifyEventHandler(System.String FileName, System.Int32 SaveOption, System.Boolean PreserveGeometryAndSketches)
```

## Parameters

- `FileName` (System.String): File name of the part to convert to a body
- `SaveOption` (System.Int32):

  Save option as defined in swFileSaveTypes_e:
  - swFileSaveAs
  - swFileSaveAsCopy
  - swFileSaveAsCopyAndOpen
- `PreserveGeometryAndSketches` (System.Boolean): True to preserve geometry and sketches, false to not

## Remarks

This event is triggered after the user clicks OK or Cancel in the Convert to Bodies dialog and before user interface validation. FileName, SaveOption and PreserveGeometryAndSketches contain the values selected in the dialog.

If developing a C++ application, use swPartConvertToBodiesPostNotify to register for this notification.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
