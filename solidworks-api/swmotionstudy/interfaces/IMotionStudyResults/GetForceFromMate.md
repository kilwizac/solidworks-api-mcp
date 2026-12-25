---
type: method
interface: IMotionStudyResults
member: GetForceFromMate
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMotionStudyResults.GetForceFromMate

Gets the force about the specified mate at the specified time.

## Signature

```csharp
System.Object GetForceFromMate(System.Double Time, System.Object Mate)
```

## Parameters

- `Time` (System.Double): Time
- `Mate` (System.Object): Mate

## Return Value

Force about the mate (see Remarks)

## Remarks

If the mate is purely angular, then the return value is [0, 0, 0].

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
