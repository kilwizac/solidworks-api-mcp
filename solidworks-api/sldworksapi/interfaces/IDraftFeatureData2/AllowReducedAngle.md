---
type: property
interface: IDraftFeatureData2
member: AllowReducedAngle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
readonly: false
---

# IDraftFeatureData2.AllowReducedAngle

Gets or sets the Allow reduced angle option for this draft feature.

## Signature

```csharp
System.Boolean AllowReducedAngle {get; set;}
```

## Return Value

True to reduce the angle of the draft, false to not

## Remarks

See SOLIDWORKS Help for details about the Allow reduced angle setting.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDraftFeatureData2.Angle`
- `IDraftFeatureData2.GetPartingLinesCount`
- `IDraftFeatureData2.IGetPartingLines`
- `IDraftFeatureData2.ISetPartingLines`
- `IDraftFeatureData2.PartingLines`
- `IPartingLineFeatureData`
