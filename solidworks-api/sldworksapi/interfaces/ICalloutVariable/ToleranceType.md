---
type: property
interface: ICalloutVariable
member: ToleranceType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.ToleranceType

Gets or sets the type of tolerance for a hole callout.

## Signature

```csharp
System.Int32 ToleranceType {get; set;}
```

## Return Value

Type of tolerance as defined in swTolType_e (see Remarks)

## Remarks

In SOLIDWORKS 2016 and later, use this property to set the type of tolerance for a hole callout. Calling IDimensionTolerance::Type to set the type of tolerance for a hole callout does not override this property's setting.

To see the effects of changing the tolerance type, use IModelView::GraphicsRedraw.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get and Set Hole Callout Variables (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_CSharp.htm)
- [Get and Set Hole Callout Variables (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VBNET.htm)
- [Get and Set Hole Callout Variables (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VB.htm)
