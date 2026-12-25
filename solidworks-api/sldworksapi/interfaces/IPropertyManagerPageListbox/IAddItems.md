---
type: method
interface: IPropertyManagerPageListbox
member: IAddItems
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPageListbox.IAddItems

Adds items to the attached drop-down list for this list box.

## Signature

```csharp
void IAddItems(System.Int16 TextCount, ref System.String Texts)
```

## Parameters

- `TextCount` (System.Int16): Number of items to add to the listbox
- `Texts` (System.String):

  - in-process, unmanaged C++: Pointer to an array of strings of items of size TextCount
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPropertyManagerPageListbox.AddItems`
