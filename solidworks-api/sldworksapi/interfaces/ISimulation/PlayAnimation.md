---
type: method
interface: ISimulation
member: PlayAnimation
returns: Animation
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [documents]
---

# ISimulation.PlayAnimation

Obsolete. Not superseded.

## Signature

```csharp
Animation PlayAnimation()
```

## Return Value

Animation

## Remarks

If an animation is playing when this method is used, then this method returns the IAnimation object for that animation. To check to see if an animation is currently playing, use ISimulation::IsAnimationPlaying.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
