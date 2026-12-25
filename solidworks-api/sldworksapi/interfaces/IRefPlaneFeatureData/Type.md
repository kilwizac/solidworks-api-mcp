---
type: property
interface: IRefPlaneFeatureData
member: Type
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IRefPlaneFeatureData.Type

Gets the type of reference plane created in SOLIDWORKS 2009 or earlier. Can also get whether a constraint-based reference plane created in SOLIDWORKS 2010 or has angle or offset distance references.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 Type {get; set;}
```

## Return Value

Type of reference plane as defined in swRefPlaneType_e

## Remarks

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Insert Reference Plane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_CSharp.htm)
- [Insert Reference Plane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_VBNET.htm)
- [Insert Reference Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Reference_Plane_Example_VB.htm)

## See Also

- `IRefPlane`
