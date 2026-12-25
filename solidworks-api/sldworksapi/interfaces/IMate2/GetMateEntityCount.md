---
type: method
interface: IMate2
member: GetMateEntityCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IMate2.GetMateEntityCount

Gets the number of entities for this mate.

## Signature

```csharp
System.Int32 GetMateEntityCount()
```

## Return Value

Number of entities for this mate

## Remarks

Call this method before calling IMate2::MateEntity to get the number of entities in the mate.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Edit Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VB.htm)
- [Get Mate Definition (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Definition_Example_VB.htm)
