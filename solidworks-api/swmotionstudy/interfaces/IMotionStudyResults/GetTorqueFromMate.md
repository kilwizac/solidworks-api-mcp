---
type: method
interface: IMotionStudyResults
member: GetTorqueFromMate
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyResults.GetTorqueFromMate

Gets the torque about the specified mate at the specified time.

## Signature

```csharp
System.Object GetTorqueFromMate(System.Double Time, System.Object Mate)
```

## Parameters

- `Time` (System.Double): Time
- `Mate` (System.Object): Mate

## Return Value

Torgue about the mate (see Remarks)

## Remarks

If the mate is purely linear, then the return value is [0. 0. 0].

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
