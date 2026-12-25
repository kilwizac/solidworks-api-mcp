---
type: interface
interface: IDiagnoseResult
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IDiagnoseResult

Get the gaps and coedges in each gap on this body.

## Remarks

A gap is the laminar loop where the coedges on the loop do not have an associated face.

## Examples

- [Get and Fill Gaps in Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_CSharp.htm)
- [Get and Fill Gaps in Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VBNET.htm)
- [Get and Fill Gaps in Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VB.htm)

## See Also

- `IFeatureManager.InsertFillSurface2`

## Accessors

- `IBody2.Diagnose`
