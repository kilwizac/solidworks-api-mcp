---
type: property
interface: IAttribute
member: IncludeInLibraryFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, features]
readonly: false
---

# IAttribute.IncludeInLibraryFeature

Gets or sets whether this attribute is included in the library feature.

## Signature

```csharp
System.Boolean IncludeInLibraryFeature {get; set;}
```

## Return Value

True if the attribute is included in the library feature, false if not

## Remarks

Attributes included in a library feature are propagated to each instance of that library feature. However, If an entity (e.g., face, edge, etc.) is shared among features and all of these features are not included in the library feature, then the attribute is not propagated.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Add Attribute to Feature and Include in Library Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_in_Library_Feature_Example_VBNET.htm)
- [Add Attribute to Feature and Include in Library Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_In_Library_Feature_Example_VB.htm)
- [Add Attribute to Feature and Include in Library Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Attribute_to_Feature_and_Include_in_Library_Feature_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData`
