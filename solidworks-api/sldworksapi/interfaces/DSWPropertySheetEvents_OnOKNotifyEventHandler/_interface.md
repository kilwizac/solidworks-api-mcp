---
type: event
interface: DSWPropertySheetEvents_OnOKNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents]
---

# DSWPropertySheetEvents_OnOKNotifyEventHandler

Fired when the OK button on the property sheet is clicked.

## Signature

```csharp
public delegate System.Int32 DSWPropertySheetEvents_OnOKNotifyEventHandler()
```

## Remarks

Your add-in can perform clean-up activities in this event. Typically, this event calls ISWPropertySheet::GetControl to retrieve data from your ActiveX control.

If developing a C++ application, use swPropertySheetOnOKNotify to register for this notification.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
