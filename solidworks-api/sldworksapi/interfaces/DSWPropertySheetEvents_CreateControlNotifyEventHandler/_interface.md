---
type: event
interface: DSWPropertySheetEvents_CreateControlNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP5
categories: [documents]
---

# DSWPropertySheetEvents_CreateControlNotifyEventHandler

Fired when the ActiveX control is created on the property page.

## Signature

```csharp
public delegate System.Int32 DSWPropertySheetEvents_CreateControlNotifyEventHandler(System.Int32 PageIndex, System.Object ControlDispatch)
```

## Parameters

- `PageIndex` (System.Int32): Index of property page within the property sheet for the add-in (see Remarks)
- `ControlDispatch` (System.Object): ActiveX control

## Return Value

ActiveX control

## Remarks

If PageIndex is the same index as returned by ISWPropertySheet::AddActivePage, then ControlDispatch will contain the Dispatch pointer of the ActiveX control.

If developing a C++ application, use swPropertySheetCreateControlNotify to register for this notification.

## Availability

SOLIDWORKS 2004 SP5, Revision Number 12.5
