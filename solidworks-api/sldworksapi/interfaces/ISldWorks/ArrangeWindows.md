---
type: method
interface: ISldWorks
member: ArrangeWindows
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.ArrangeWindows

Arranges the open windows in SOLIDWORKS.

## Signature

```csharp
void ArrangeWindows(System.Int32 Style)
```

## Parameters

- `Style` (System.Int32):

  Type of arrangement where:
  - 0 = Cascade
  - 1 = Tile horizontally
  - 2 = Tile vertically

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Create and Arrange Windows (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Arrange_Windows_Example_VB.htm)

## See Also

- `ISldWorks.CreateNewWindow`
