---
type: event
interface: DMotionStudyEvents_PartCollideNotifyEventHandler
docset: swmotionstudy
deprecated: false
since_version: 2008 SP1
categories: [parts]
---

# DMotionStudyEvents_PartCollideNotifyEventHandler

Fired when a collision between two components occurs.

## Signature

```csharp
public delegate System.Int32 DMotionStudyEvents_PartCollideNotifyEventHandler(System.Double Time, System.Object Component1, System.Object Component2, System.Object Vector1, System.Object Vector2, System.Object SurfaceNormal1, System.Object SurfaceNormal2)
```

## Parameters

- `Time` (System.Double): Time of collision
- `Component1` (System.Object): Component 1
- `Component2` (System.Object): Component 2
- `Vector1` (System.Object): Point on Component1
- `Vector2` (System.Object): Point on Component 2
- `SurfaceNormal1` (System.Object): Surface normal of Component 1
- `SurfaceNormal2` (System.Object): Surface normal of Component 2

## Remarks

If developing a C++ application, then use swMotionStudyPartCollideNotify to register for this notification.

## Availability

SOLIDWORKS 2008 SP01, Revision Number 16.1
