---
type: method
interface: IPropertyManagerPage2
member: IAddGroupBox
returns: PropertyManagerPageGroup
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPage2.IAddGroupBox

Adds a group box to a PropertyManager page.

## Signature

```csharp
PropertyManagerPageGroup IAddGroupBox(System.Int32 ID, System.String Caption, System.Int32 Options)
```

## Parameters

- `ID` (System.Int32): Resource ID of the group box
- `Caption` (System.String): Title of the group box
- `Options` (System.Int32): Options as defined in swAddGroupBoxOptions_e

## Return Value

Newly created PropertyManager page group box

## Remarks

Use this method to set properties on the PropertyManager page before the page is displayed or while it is closed. See IPropertyManagerPage2::Show2 and PropertyManagerPage2::Close for details.

To change the title of an existing group box, use IPropertyManagerPageGroup::Caption.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPropertyManagerPage2.AddGroupBox`
