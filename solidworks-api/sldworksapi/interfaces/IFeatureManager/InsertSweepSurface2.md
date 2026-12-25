---
type: method
interface: IFeatureManager
member: InsertSweepSurface2
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.InsertSweepSurface2

Obsolete. Superseded by IFeatureManager::InsertSweepSurface3.

## Signature

```csharp
Feature InsertSweepSurface2(System.Boolean Propagate, System.Int16 TwistCtrlOption, System.Boolean KeepTangency, System.Boolean BAdvancedSmoothing, System.Int16 StartMatchingType, System.Int16 EndMatchingType, System.Int16 PathAlign, System.Boolean UseFeatScope, System.Boolean UseAutoSelect, System.Double TwistAngle, System.Boolean BMergeSmoothFaces)
```

## Parameters

- `Propagate` (System.Boolean): True propagates the sweep to the next edge, false causes the sweep to occur only on the selected edge; to propagate to the next edge, the next edge must be tangent to the current edge
- `TwistCtrlOption` (System.Int16): Twist control option as defined in swTwistControlType_e
- `KeepTangency` (System.Boolean): If the sweep section has tangent segments, then true to cause the corresponding surfaces in the resulting sweep to be tangent, false to not
- `BAdvancedSmoothing` (System.Boolean): If the sweep section has circular or elliptical arcs, then true to approximate the sections and smooth the surfaces, false to not
- `StartMatchingType` (System.Int16): Tangency type as defined in swTangencyType_e
- `EndMatchingType` (System.Int16): Tangency type as defined in swTangencyType_e
- `PathAlign` (System.Int16): Align path type (see Remarks)
- `UseFeatScope` (System.Boolean): True if the feature only affects selected bodies, false if the feature affects all bodies
- `UseAutoSelect` (System.Boolean): True to automatically select all bodies and have the feature affect those bodies, false to select the bodies the feature affects (see Remarks)
- `TwistAngle` (System.Double): If TwistCtrlOption set to swTwistControlType_e.swTwistControlConstantTwistAlongPath, then specify end twist angle
- `BMergeSmoothFaces` (System.Boolean): True to merge smooth faces, false to not

## Return Value

Pointer to the IFeature object

## Remarks

Because you are creating a surface, the sections can be open.

Use IModelDocExtension::SelectByID2 to select the profile and sweep curves. The mark for:
- 1 = Profile selection
- 2 = Guide curve selection, if provided
- 4 = Sweep path

The PathAlign argument is available when TwistCtrlOption is set to swTwistControlFollowPath and can take one of these values:
- 0 = None; no correction (default)
- 2 = Direction vector; a plane, planar face, or line defines the path
- 3 = All faces; includes neighboring faces

When UseAutoSelect is false, the user must select the bodies that the feature will affect.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
