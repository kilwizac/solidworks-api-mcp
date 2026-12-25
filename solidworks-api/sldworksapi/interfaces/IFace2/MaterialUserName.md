---
type: property
interface: IFace2
member: MaterialUserName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry, ui]
readonly: false
---

# IFace2.MaterialUserName

Gets or sets the material name, which is visible to the user.

## Signature

```csharp
System.String MaterialUserName {get; set;}
```

## Return Value

Material user name property on the face

## Remarks

This property is not supported for faces obtained from reference surface bodies.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.MaterialIdName`
- `IModelDoc2.MaterialUserName`
- `IPartDoc.MaterialUserName`
