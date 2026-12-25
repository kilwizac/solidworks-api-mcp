---
type: method
interface: ISldWorks
member: IsBackgroundProcessingCompleted
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
---

# ISldWorks.IsBackgroundProcessingCompleted

Gets whether SOLIDWORKS has finished background processing a drawing document that requires a lot of CPU time to open.

## Signature

```csharp
System.Boolean IsBackgroundProcessingCompleted(System.String FilePath)
```

## Parameters

- `FilePath` (System.String): Fully qualified path and filename of the drawing document that was opened in a background process

## Return Value

True if background processing is finished, false if not

## Remarks

SOLIDWORKS recommends that you only use this method with ISldWorks::EnableBackgroundProcessing and IDrawingDoc::BackgroundProcessingOption when you can quickly open a drawing document via the user interface, but that same drawing takes significantly more time to open programmatically.

To more efficiently and programmatically open a drawing document that requires a lot of CPU time and no user input:
  1. Set ISldWorks::EnableBackgroundProcessing to true.
  2. Use ISldWorks Event BackgroundProcessingStartNotify to handle the background processing start event.
  3. Open the drawing document by calling either ISldWorks::OpenDoc6 or ISldWorks::OpenDoc7.
  4. Set IDrawingDoc::BackgroundProcessingOption to swBackgroundProcessOption_e.swBackgroundProcessing_DeferToApplication.
  5. Call ISldWorks::IsBackgroundProcessingCompleted repeatedly, which polls the status of the open operation, to know when background processing ends.
  6. Use ISldWorks Event BackgroundProcessingEndNotify to handle the background processing end event.
  7. When the open operation is finished, set ISldWorks::EnableBackgroundProcessing to false.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
