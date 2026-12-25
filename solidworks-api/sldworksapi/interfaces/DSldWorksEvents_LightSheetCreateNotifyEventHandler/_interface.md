---
type: event
interface: DSldWorksEvents_LightSheetCreateNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSldWorksEvents_LightSheetCreateNotifyEventHandler

Fired when a lighting sheet has been created.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_LightSheetCreateNotifyEventHandler(System.Object NewSheet, System.Int32 sheetType, System.Int32 LightId)
```

## Parameters

- `NewSheet` (System.Object): New lighting sheet
- `sheetType` (System.Int32): Type of the new lighting sheet
- `LightId` (System.Int32): Light sheet ID

## Remarks

If developing a C++ application, use swAppLightSheetCreateNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
