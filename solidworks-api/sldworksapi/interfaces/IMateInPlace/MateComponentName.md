---
type: property
interface: IMateInPlace
member: MateComponentName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
readonly: true
---

# IMateInPlace.MateComponentName

Gets the name of the specified component for this Inplace mate.

## Signature

```csharp
System.String MateComponentName(System.Int32 NIndex) {get;}
```

## Parameters

- `NIndex` (System.Int32): 0-based index associated with the specified component

## Return Value

Name of the specified component

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Component Names and Types for Inplace MAte (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Names_and_Types_for_Inplace_Mate_Example_VB.htm)
- [Get Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_CSharp.htm)
- [Get Mates (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_VBNET.htm)
- [Get Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_VB.htm)
