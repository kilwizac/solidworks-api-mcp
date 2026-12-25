---
type: property
interface: ILibraryFeatureData
member: LinkToLibraryPart
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, parts]
readonly: false
---

# ILibraryFeatureData.LinkToLibraryPart

Gets or sets whether to the link the library feature to its parent library feature document.

## Signature

```csharp
System.Boolean LinkToLibraryPart {get; set;}
```

## Return Value

True to link the library feature to its parent library feature document, false to not

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.LibraryPart`
- `ILibraryFeatureData.Initialize`
