---
type: event
interface: DModelViewEvents_PerspectiveViewNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# DModelViewEvents_PerspectiveViewNotifyEventHandler

Post-notifies the user program when the perspective view is changed (for example, if the user rotates the perspective view).

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_PerspectiveViewNotifyEventHandler(System.Double Left, System.Double Right, System.Double bottom, System.Double Top, System.Double zNear, System.Double zFar)
```

## Parameters

- `Left` (System.Double): Coordinate of the left vertical clipping plane
- `Right` (System.Double): Coordinate of the right vertical clipping plane
- `bottom` (System.Double): Coordinate of the bottom horizontal clipping plane
- `Top` (System.Double): Coordinate of the top horizontal clipping plane
- `zNear` (System.Double): Distance to the near depth clipping plane
- `zFar` (System.Double): Distance to the far depth clipping plane

## Remarks

If developing a C++ application, use swViewPerspectiveViewNotify to register for this notification.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
