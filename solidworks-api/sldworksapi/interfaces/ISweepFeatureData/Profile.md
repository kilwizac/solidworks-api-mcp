---
type: property
interface: ISweepFeatureData
member: Profile
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.Profile

Gets and sets the sketch profile or tool body for this sweep feature.

## Signature

```csharp
System.Object Profile {get; set;}
```

## Return Value

Sketch profile or tool body for this sweep feature (see Remarks)

## Remarks

| If a... | Then the type of object is a... |
|---|---|
| Sketch profile | Face, edge, or curve |
| Tool body (see NOTE) | Body that is convex, not merged with the main body and consists of one of the following: A revolved feature that consist of analytical geometry only, such as lines and arcs; A cylindrical extruded feature |

NOTE: Tool bodies are supported in swept-cut features in SOLIDWORKS API 2017 FCS and later.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.CircularProfile`
- `ISweepFeatureData.GetProfileType`
- `ISweepFeatureData.Direction`
