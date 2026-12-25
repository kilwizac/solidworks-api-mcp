---
type: property
interface: IPropertyManagerPageOption
member: Style
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP4
categories: [ui]
readonly: false
---

# IPropertyManagerPageOption.Style

Gets or sets style-related properties for an option on a PropertyManager page.

## Signature

```csharp
System.Int32 Style {get; set;}
```

## Return Value

Option style as defined in swPropMgrPageOptionStyle_e

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

## Availability

SOLIDWORKS 2001Plus SP4, Revision Number 10.4
