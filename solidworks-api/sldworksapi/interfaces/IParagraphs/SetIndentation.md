---
type: method
interface: IParagraphs
member: SetIndentation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.SetIndentation

Sets the indentation of the current paragraph.

## Signature

```csharp
System.Boolean SetIndentation(System.Double FirstlineIndent, System.Double Indent, System.Double IndentIncrement)
```

## Parameters

- `FirstlineIndent` (System.Double): Indentation of first line
- `Indent` (System.Double): Indentation of lines other than the first line
- `IndentIncrement` (System.Double): Amount by which to increment the current indents

## Return Value

True if successful, false if not

## Remarks

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

After calling this method, call IParagraphs::UpdateParagraph to update the model.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IParagraphs.GetIndentation`
