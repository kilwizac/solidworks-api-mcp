---
type: event
interface: DSldWorksEvents_PropertySheetCreateNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSldWorksEvents_PropertySheetCreateNotifyEventHandler

Notifies the user program when an exported ISWPropertySheet is created so that the application can add pages to it.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_PropertySheetCreateNotifyEventHandler(System.Object Sheet, System.Int32 sheetType)
```

## Parameters

- `Sheet` (System.Object): Property sheet
- `sheetType` (System.Int32): Type of the property sheet as defined in swPropSheetType_e

## Remarks

If developing a C++ application, use swAppPropertySheetCreateNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
