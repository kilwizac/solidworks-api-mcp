---
type: method
interface: IPropertyManagerPageCombobox
member: IAddItems
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPageCombobox.IAddItems

Adds items to the attached drop-down list for this combo box.

## Signature

```csharp
void IAddItems(System.Int16 TextCount, ref System.String Texts)
```

## Parameters

- `TextCount` (System.Int16): Number of items to add
- `Texts` (System.String):

  - in-process, unmanaged C++: Pointer to an array of strings of the items of size TextCount
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPropertyManagerPageCombobox.AddItems`
