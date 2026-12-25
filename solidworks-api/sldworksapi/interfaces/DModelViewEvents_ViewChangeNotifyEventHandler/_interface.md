---
type: event
interface: DModelViewEvents_ViewChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# DModelViewEvents_ViewChangeNotifyEventHandler

Post-notifies the user program when a view is altered and returns the new transform matrix of the view.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_ViewChangeNotifyEventHandler(System.Object View)
```

## Parameters

- `View` (System.Object): See Remarks

## Remarks

In Visual Basic for Applications (VBA), the view argument is a VARIANT of type SafeArray of 16 doubles:

| Elements | Values |
|---|---|
| First 9 | Standard 3x3 rotation matrix |
| Next 3 | Define translation |
| Next 1 | For scaling |
| Last 3 | Not used |

Your application is responsible for destroying the SafeArray when you are finished with it.

If developing a C++ application, use swViewChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
