---
type: method
interface: IMotionStudy
member: IGetMotionFeatures
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents, features]
---

# IMotionStudy.IGetMotionFeatures

Gets the motion features in this motion study.

## Signature

```csharp
System.Object IGetMotionFeatures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of motion features in this motion study

## Return Value

Array of motion features in this motion study

## Remarks

Before calling this method, call IMotionStudy::GetMotionFeaturesCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IMotionStudy.GetMotionFeatures`
