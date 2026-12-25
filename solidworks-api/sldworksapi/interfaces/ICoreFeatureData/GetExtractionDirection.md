---
type: method
interface: ICoreFeatureData
member: GetExtractionDirection
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ICoreFeatureData.GetExtractionDirection

Gets the entities that define the extraction direction of this core feature.

## Signature

```csharp
System.Int32 GetExtractionDirection(out System.Int32 Type1, out System.Object PDir1, out System.Int32 Type2, out System.Object PDir2)
```

## Parameters

- `Type1` (System.Int32): Type of entity as defined in swSelectType_e
- `PDir1` (System.Object): Entity that defines the extraction direction (see Remarks)
- `Type2` (System.Int32): Type of entity as defined in swSelectType_e
- `PDir2` (System.Object): Entity that defines the extraction direction (see Remarks)

## Return Value

Number of entities that define the extraction direction

## Remarks

The types of entities that define the extraction direction are:
- Face
- Plane
- Edge
- Vertex
- Sketch line
- Sketch point

There can be two entities because two sketch points can specify a direction.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Core Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_CSharp.htm)
- [Get Core Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VBNET.htm)
- [Get Core Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VB.htm)

## See Also

- `ICoreFeatureData.SetExtractionDirection`
