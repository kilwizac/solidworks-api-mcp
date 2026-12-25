---
type: property
interface: ISheetMetalFeatureData
member: FixedReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP1
categories: [features]
readonly: false
---

# ISheetMetalFeatureData.FixedReference

Gets or sets the fixed face or edge for this sheet metal feature.

## Signature

```csharp
System.Object FixedReference {get; set;}
```

## Return Value

Fixed reference entity (edge or face)

## Remarks

To access the fixed reference of a sheet metal feature in sheet metal models created in SOLIDWORKS 2013 or later, follow the examples of IModelDocExtension::GetTemplateSheetMetal.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001 SP1, Revision Number 9.1

## Examples

- [Get Fixed Face of Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Fixed_Face_of_Sheet_Metal_Part_Example_VB.htm)
