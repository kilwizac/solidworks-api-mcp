---
type: method
interface: IFeatureManager
member: MakeStyledCurves2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.MakeStyledCurves2

Fits a spline to the preselected sketch segments to make a smooth edge on the model.

## Signature

```csharp
System.Boolean MakeStyledCurves2(System.Double Tolerance, System.Int32 Mode)
```

## Parameters

- `Tolerance` (System.Double): Deviation permitted from the selected geometry
- `Mode` (System.Int32):

  - 1 = Convert the selected geometry to construction geometry
  - 11 = delete the selected geometry

## Return Value

True if fit spline is created, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
