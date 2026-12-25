---
type: method
interface: IGtol
member: GetWitnessLine
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [dimensions]
---

# IGtol.GetWitnessLine

Gets the extension line that connects the leader of this geometric tolerance with the entity being dimensioned.

## Signature

```csharp
System.Object GetWitnessLine()
```

## Return Value

An array of six doubles (see Remarks)

## Remarks

As you drag a geometric tolerance leader off an entity, SOLIDWORKS dynamically builds a witness or extension line that connects the leader to the entity.

The return value is the following array of six doubles:

```
[ startPt[3], endPt[3] ]
```

where:
- startPt[3] = x,y,z start point coordinates of the witness line
- endPt[3] = x,y,z end point coordinates of the witness line

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get GTol Witness Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_GTol_Witness_Line_Example_VB.htm)
- [Get GTol Witness Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_GTol_Witness_Line_Example_VBNET.htm)
- [Get GTol Witness Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_GTol_Witness_Line_Example_CSharp.htm)

## See Also

- `IGtol.IGetWitnessLine`
