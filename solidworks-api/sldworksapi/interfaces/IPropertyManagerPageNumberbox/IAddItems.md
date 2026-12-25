---
type: method
interface: IPropertyManagerPageNumberbox
member: IAddItems
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IPropertyManagerPageNumberbox.IAddItems

Adds items to the attached drop-down list of a number box.

## Signature

```csharp
void IAddItems(System.Int16 TextCount, ref System.String Texts)
```

## Parameters

- `TextCount` (System.Int16): Number of items to add
- `Texts` (System.String):

  - in-process, unmanaged C++: Pointer to an array of strings of items

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## See Also

- `IPropertyManagerPageNumberbox.AddItems`
