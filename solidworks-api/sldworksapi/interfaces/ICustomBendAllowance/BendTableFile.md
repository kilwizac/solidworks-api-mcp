---
type: property
interface: ICustomBendAllowance
member: BendTableFile
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, file-io]
readonly: false
---

# ICustomBendAllowance.BendTableFile

Gets or sets the path and file name for the bend table.

## Signature

```csharp
System.String BendTableFile {get; set;}
```

## Return Value

Path and file name for the bend table

## Remarks

When using this property to set the path and file name for a bend table, then the type of custom bend allowance is set to this type. However, the last ICustomBendAllowance property called to set a value also re-sets the type of custom bend allowance to its type.

See the ICustomBendAllowance Remarks.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ICustomBendAllowance](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICustomBendAllowance.html)
- [Change Bend Radius of Sketch Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)
